import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setLoggedIn }) {
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");
const navigate = useNavigate();

const handleLogin = (e) => {
    e.preventDefault();
    if (username === "agrinova" && password === "1234") {
    setError("");
      setLoggedIn(true);           // ✅ set login state
      navigate("/");               // redirect to home
    } else {
    setError("Invalid username or password");
    }
};

return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
    <h2 style={{ textAlign: "center" }}>🔑 Login</h2>
    <form onSubmit={handleLogin}>
        <div style={{ marginBottom: 15 }}>
        <label>Username:</label>
        <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #ccc" }}
            placeholder="Enter username"
        />
        </div>
        <div style={{ marginBottom: 15 }}>
        <label>Password:</label>
        <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #ccc" }}
            placeholder="Enter password"
        />
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={{
        width: "100%",
        padding: 10,
        borderRadius: 20,
        border: "none",
        background: "linear-gradient(135deg, #43a047, #1e88e5)",
        color: "white",
        fontWeight: 600,
        cursor: "pointer",
        marginTop: 10
        }}>
        Login
        </button>
    </form>
    </div>
);
}

export default Login;
