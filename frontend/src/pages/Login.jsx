
import { useState } from "react";
import { loginStudent } from "../services/StudentApi.jsx";
import socket from "../services/socket.js";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await loginStudent({
                email,
                password
            });

            socket.connect();

            alert(response.message || "Login successful!");

            setEmail("");
            setPassword("");

        } catch (error) {
            console.error(
                "Login error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                error.message ||
                "Login failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-1 justify-center items-center">
            <form
                onSubmit={handleLogin}
                className="flex flex-col gap-4 w-80 p-6 border rounded-lg shadow-md"
            >
                <h2 className="text-2xl font-bold text-center">
                    Student Login
                </h2>

                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2 rounded"
                    required
                />

                <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-2 rounded"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-700 text-white p-2 rounded hover:bg-blue-800 disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}

export default Login;
