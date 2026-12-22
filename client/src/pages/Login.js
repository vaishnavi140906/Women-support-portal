
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {

    const navigate = useNavigate();

    const [admin, setAdmin] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    // Handle Input Changes
    const handleChange = (e) => {
        setAdmin({
            ...admin,
            [e.target.name]: e.target.value
        });
    };

    // Admin Login
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const result = await onLogin(admin);

            alert("Login successful!");

            navigate("/dashboard");
        }
        catch (error) {
            console.log(error);

            setError(
                error.response?.data?.message || "Invalid email or password"
            );
        }
    };

    return (
        <div className="login-page">

            <h1>Admin Login</h1>

            <p>Login to manage women's support resources.</p>

            <form onSubmit={handleSubmit}>

                <label>Email Address</label>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={admin.email}
                    onChange={handleChange}
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={admin.password}
                    onChange={handleChange}
                    required
                />

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;
