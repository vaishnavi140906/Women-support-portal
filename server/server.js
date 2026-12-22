const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGO_URL = process.env.MONGO_URL;
const JWT_SECRET = process.env.JWT_SECRET;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN;

const requiredEnvironment = ["MONGO_URL", "JWT_SECRET", "CLIENT_ORIGIN"];
const missingEnvironment = requiredEnvironment.filter(
    (name) => !process.env[name]
);

if (
    missingEnvironment.length > 0 ||
    JWT_SECRET.length < 32 ||
    !/^https?:\/\//i.test(CLIENT_ORIGIN)
) {
    console.error("Missing or invalid server environment configuration");
    process.exit(1);
}

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));

const corsOptions = {
    origin: (origin, callback) => {
        callback(null, !origin || origin === CLIENT_ORIGIN);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

const adminsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        required: true,
        enum: ["admin"]
    }
});

const Admin = mongoose.model("Admin", adminsSchema, "admins");

const resourcesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    contactNumber: {
        type: String,
        trim: true
    },
    websiteLink: {
        type: String,
        trim: true
    },
    dateAdded: Date
});

const Resource = mongoose.model("Resource", resourcesSchema);

const asyncHandler = (handler) => (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
};

const isBcryptHash = (value) => /^\$2[aby]\$/.test(value);
const isValidEmail = (value) =>
    typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isValidObjectId = (value) =>
    typeof value === "string" && /^[a-f\d]{24}$/i.test(value);
const hasControlCharacters = (value) =>
    /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);
const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const validateBody = (allowedFields, requiredFields = []) => (
    req,
    res,
    next
) => {
    if (
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body)
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    const keys = Object.keys(req.body);
    const hasUnexpectedField = keys.some(
        (key) => !allowedFields.includes(key)
    );
    const hasMissingField = requiredFields.some(
        (key) => !Object.prototype.hasOwnProperty.call(req.body, key)
    );

    if (hasUnexpectedField || hasMissingField) {
        return res.status(400).json({ message: "Invalid input" });
    }

    next();
};

const validateQuery = (allowedFields) => (req, res, next) => {
    const keys = Object.keys(req.query);

    if (keys.some((key) => !allowedFields.includes(key))) {
        return res.status(400).json({ message: "Invalid input" });
    }

    next();
};

const validateNoQuery = validateQuery([]);

const validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if (
        !isValidEmail(email) ||
        typeof password !== "string" ||
        password.length < 1 ||
        password.length > 128 ||
        hasControlCharacters(password)
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    req.body.email = email.trim().toLowerCase();
    next();
};

const RESOURCE_FIELDS = [
    "title",
    "category",
    "description",
    "contactNumber",
    "websiteLink"
];
const ALLOWED_CATEGORIES = new Set([
    "Rights",
    "Scheme",
    "Helpline",
    "Helplines",
    "Organization"
]);

const validateResourceValues = (req, res, next) => {
    const fields = Object.keys(req.body);

    if (fields.length === 0) {
        return res.status(400).json({ message: "Invalid input" });
    }

    if (
        Object.prototype.hasOwnProperty.call(req.body, "title") &&
        (
            typeof req.body.title !== "string" ||
            req.body.title.trim().length < 1 ||
            req.body.title.length > 150 ||
            hasControlCharacters(req.body.title)
        )
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    if (
        Object.prototype.hasOwnProperty.call(req.body, "category") &&
        (
            typeof req.body.category !== "string" ||
            !ALLOWED_CATEGORIES.has(req.body.category)
        )
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    if (
        Object.prototype.hasOwnProperty.call(req.body, "description") &&
        (
            typeof req.body.description !== "string" ||
            req.body.description.trim().length < 1 ||
            req.body.description.length > 2000 ||
            hasControlCharacters(req.body.description)
        )
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    if (
        Object.prototype.hasOwnProperty.call(req.body, "contactNumber") &&
        (
            typeof req.body.contactNumber !== "string" ||
            req.body.contactNumber.length > 30 ||
            !/^[0-9+\-().\s]*$/.test(req.body.contactNumber) ||
            hasControlCharacters(req.body.contactNumber)
        )
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    if (
        Object.prototype.hasOwnProperty.call(req.body, "websiteLink") &&
        (
            typeof req.body.websiteLink !== "string" ||
            req.body.websiteLink.length > 500 ||
            hasControlCharacters(req.body.websiteLink)
        )
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    if (
        req.body.websiteLink &&
        !/^https?:\/\//i.test(req.body.websiteLink)
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    if (req.body.websiteLink) {
        try {
            const parsedUrl = new URL(req.body.websiteLink);

            if (
                !["http:", "https:"].includes(parsedUrl.protocol) ||
                !parsedUrl.hostname
            ) {
                return res.status(400).json({ message: "Invalid input" });
            }
        } catch (error) {
            return res.status(400).json({ message: "Invalid input" });
        }
    }

    if (req.body.title) {
        req.body.title = req.body.title.trim();
    }

    if (req.body.description) {
        req.body.description = req.body.description.trim();
    }

    if (req.body.contactNumber) {
        req.body.contactNumber = req.body.contactNumber.trim();
    }

    if (req.body.websiteLink) {
        req.body.websiteLink = req.body.websiteLink.trim();
    }

    next();
};

const validateObjectId = (req, res, next) => {
    if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid resource ID" });
    }

    next();
};

const validateSearch = (req, res, next) => {
    const search = req.query.search;

    if (
        typeof search !== "string" ||
        search.trim().length < 1 ||
        search.length > 100 ||
        hasControlCharacters(search)
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    req.query.search = search.trim();
    next();
};

const validateCategory = (req, res, next) => {
    const category = req.query.category;

    if (
        typeof category !== "string" ||
        !ALLOWED_CATEGORIES.has(category)
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    next();
};

const validateSort = (req, res, next) => {
    if (
        Object.prototype.hasOwnProperty.call(req.query, "sort") &&
        req.query.sort !== "1"
    ) {
        return res.status(400).json({ message: "Invalid input" });
    }

    next();
};

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        message: "Too many login attempts. Try again later."
    }
});

const DUMMY_PASSWORD_HASH = bcrypt.hashSync("dummy-password", 12);

const authenticateAdmin = async (req, res, next) => {
    const authorization = req.get("Authorization");

    if (
        typeof authorization !== "string" ||
        !authorization.startsWith("Bearer ")
    ) {
        return res.status(401).json({ message: "Authentication required" });
    }

    const token = authorization.slice(7).trim();

    if (!token || token.includes(" ")) {
        return res.status(401).json({ message: "Authentication required" });
    }

    let payload;

    try {
        payload = jwt.verify(token, JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch (error) {
        return res.status(401).json({ message: "Authentication required" });
    }

    if (
        !payload ||
        typeof payload !== "object" ||
        !isValidObjectId(payload.adminId)
    ) {
        return res.status(401).json({ message: "Authentication required" });
    }

    try {
        const admin = await Admin.findById(payload.adminId).select(
            "name email role"
        );

        if (
            !admin ||
            typeof admin.role !== "string" ||
            admin.role.toLowerCase() !== "admin"
        ) {
            return res.status(401).json({ message: "Authentication required" });
        }

        req.admin = {
            name: admin.name,
            email: admin.email,
            role: admin.role
        };

        next();
    } catch (error) {
        next(error);
    }
};

const bootstrapAdmin = async () => {
    const email = process.env.ADMIN_EMAIL;
    const passwordHash = process.env.ADMIN_PASSWORD_HASH;

    if (!email && !passwordHash) {
        return;
    }

    if (
        !isValidEmail(email) ||
        typeof passwordHash !== "string" ||
        !isBcryptHash(passwordHash)
    ) {
        throw new Error("Invalid admin bootstrap configuration");
    }

    const existingAdmin = await Admin.findOne({
        email: email.trim().toLowerCase()
    });

    if (!existingAdmin) {
        await Admin.create({
            name: "Administrator",
            email: email.trim().toLowerCase(),
            password: passwordHash,
            role: "admin"
        });
    }
};

const migrateAdminPasswords = async () => {
    const admins = await Admin.find({}).select("+password");

    for (const admin of admins) {
        if (
            typeof admin.password === "string" &&
            !isBcryptHash(admin.password)
        ) {
            admin.password = await bcrypt.hash(admin.password, 12);
            await admin.save();
        }
    }
};

app.get("/", validateNoQuery, (req, res) => {
    res.send("Women Support and Awareness Portal");
});

app.post(
    "/api/admin/login",
    loginLimiter,
    validateBody(["email", "password"], ["email", "password"]),
    validateLogin,
    asyncHandler(async (req, res) => {
        const { email, password } = req.body;
        const admin = await Admin.findOne({ email }).select("+password");

        let passwordMatches = false;

        if (admin) {
            passwordMatches = await bcrypt.compare(
                password,
                admin.password
            );
        } else {
            await bcrypt.compare(password, DUMMY_PASSWORD_HASH);
        }

        if (!admin || !passwordMatches) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                adminId: admin._id.toString(),
                role: admin.role
            },
            JWT_SECRET,
            {
                algorithm: "HS256",
                expiresIn: "1h"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            admin: {
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });
    })
);

app.get(
    "/api/admin/verify",
    validateNoQuery,
    authenticateAdmin,
    (req, res) => {
        res.status(200).json({ admin: req.admin });
    }
);

app.post(
    "/api/resources",
    authenticateAdmin,
    validateBody(
        RESOURCE_FIELDS,
        ["title", "category", "description"]
    ),
    validateResourceValues,
    asyncHandler(async (req, res) => {
        const resource = new Resource(req.body);
        const result = await resource.save();

        res.status(201).json(result);
    })
);

app.get(
    "/api/resources",
    validateNoQuery,
    asyncHandler(async (req, res) => {
        const output = await Resource.find();
        res.send(output);
    })
);

app.get(
    "/api/resources/:id",
    validateNoQuery,
    validateObjectId,
    asyncHandler(async (req, res) => {
        const output = await Resource.findById(req.params.id);

        if (!output) {
            return res.status(404).json({ message: "Resource not found" });
        }

        res.send(output);
    })
);

app.delete(
    "/api/resources/:id",
    authenticateAdmin,
    validateNoQuery,
    validateObjectId,
    asyncHandler(async (req, res) => {
        const result = await Resource.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).json({ message: "Resource not found" });
        }

        res.send("Resource deleted successfully");
    })
);

app.put(
    "/api/resources/:id",
    authenticateAdmin,
    validateNoQuery,
    validateObjectId,
    validateBody(
        RESOURCE_FIELDS,
        ["title", "category", "description"]
    ),
    validateResourceValues,
    asyncHandler(async (req, res) => {
        const result = await Resource.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!result) {
            return res.status(404).json({ message: "Resource not found" });
        }

        res.send("Resource updated successfully");
    })
);

app.get(
    "/api/resourcesSearch",
    validateQuery(["search"]),
    validateSearch,
    asyncHandler(async (req, res) => {
        const result = await Resource.find({
            title: {
                $regex: escapeRegex(req.query.search),
                $options: "i"
            }
        });

        res.send(result);
    })
);

app.get(
    "/api/resourcesByCategory",
    validateQuery(["category"]),
    validateCategory,
    asyncHandler(async (req, res) => {
        const result = await Resource.find({
            category: req.query.category
        });

        res.send(result);
    })
);

app.patch(
    "/api/resources/:id",
    authenticateAdmin,
    validateNoQuery,
    validateObjectId,
    validateBody(RESOURCE_FIELDS),
    validateResourceValues,
    asyncHandler(async (req, res) => {
        const result = await Resource.findByIdAndUpdate(
            req.params.id,
            {
                $set: req.body
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!result) {
            return res.status(404).json({ message: "Resource not found" });
        }

        res.send("Resource updated successfully using PATCH method");
    })
);

app.get(
    "/api/resourcesStatistics",
    validateNoQuery,
    asyncHandler(async (req, res) => {
        const result = await Resource.aggregate([
            {
                $group: {
                    _id: "$category",
                    totalResources: { $sum: 1 }
                }
            }
        ]);

        res.send(result);
    })
);

app.get(
    "/api/resourcesSort",
    validateQuery(["sort"]),
    validateSort,
    asyncHandler(async (req, res) => {
        const result = await Resource.find().sort({
            _id: 1
        });

        res.send(result);
    })
);

app.use((req, res) => {
    res.status(404).json({ message: "Not found" });
});

app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && error.status === 400) {
        return res.status(400).json({ message: "Invalid JSON" });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ message: "Invalid input" });
    }

    console.error("Unhandled server error");
    res.status(500).json({ message: "Internal server error" });
});

const startServer = async () => {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB Connected Successfully");

    await bootstrapAdmin();
    await migrateAdminPasswords();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};
startServer().catch(() => {
    console.error("Server startup failed");
    process.exit(1);
});
