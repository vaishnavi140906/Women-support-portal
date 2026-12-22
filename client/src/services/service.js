
import axios from "axios";

const API_URL =
    process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = axios.create({
    baseURL: API_URL
});

const AUTH_TOKEN_KEY = "adminToken";

export const getAuthToken = () => {
    return localStorage.getItem(AUTH_TOKEN_KEY);
};

export const clearAuthToken = () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
};

const setAuthToken = (token) => {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
};

api.interceptors.request.use((config) => {
    const token = getAuthToken();

    if (token) {
        config.headers.Authorization = "Bearer " + token;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            clearAuthToken();

            if (window.location.pathname !== "/login") {
                window.location.assign("/login");
            }
        }

        return Promise.reject(error);
    }
);

// Check Server Status
export const checkStatus = async () => {
    return api.get("/");
};

// Admin Login
export const adminLogin = (admin) => {
    return api.post("/api/admin/login", admin).then((response) => {
        setAuthToken(response.data.token);
        return response;
    });
};

// Verify Admin Token
export const verifyAdminToken = () => {
    return api.get("/api/admin/verify");
};

// Add Resource
export const addResourceToDB = (newResource) => {
    return api.post("/api/resources", newResource);
};

// Fetch All Resources
export const fetchAllResources = () => {
    return api.get("/api/resources");
};

// Fetch Resource by ID
export const fetchResourceByID = (id) => {
    return api.get("/api/resources/" + id);
};

// Delete Resource
export const deleteResourceFromDB = (id) => {
    return api.delete("/api/resources/" + id);
};

// Update Resource
export const updateResourceInDB = (id, updatedResource) => {
    return api.put("/api/resources/" + id, updatedResource);
};

// Search Resources
export const searchResources = (search) => {
    return api.get("/api/resourcesSearch", {
        params: { search }
    });
};

// Filter Resources by Category
export const filterResourcesByCategory = (category) => {
    return api.get("/api/resourcesByCategory", {
        params: { category }
    });
};

// Resource Statistics
export const fetchResourceStats = () => {
    return api.get("/api/resourcesStatistics");
};

// Sort Resources
export const sortResources = () => {
    return api.get("/api/resourcesSort");
};
