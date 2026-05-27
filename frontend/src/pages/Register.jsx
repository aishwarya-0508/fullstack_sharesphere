import { useState } from "react";

function Register({ onLoginSuccess }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        setSuccess("✅ " + (data.message || "Registration successful!"));
        
        setTimeout(() => {
          onLoginSuccess();
        }, 1500);
      } else {
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-section">

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <div style={{ fontSize: '48px', marginBottom: '15px' }}>✨</div>
        <h2 style={{ margin: '0 0 8px 0', fontSize: '28px' }}>Create Account</h2>
        <p style={{ color: '#888', margin: '0', fontSize: '14px' }}>Join our community today</p>
      </div>

      {success && (
        <div style={{ 
          background: '#d4edda', 
          color: '#155724', 
          padding: '16px', 
          borderRadius: '8px', 
          marginBottom: '20px',
          fontSize: '15px',
          border: '2px solid #28a745',
          animation: 'slideIn 0.3s ease'
        }}>
          ✓ {success}
        </div>
      )}

      {error && (
        <div style={{ 
          background: '#fee', 
          color: '#c33', 
          padding: '16px', 
          borderRadius: '8px', 
          marginBottom: '20px',
          fontSize: '15px',
          border: '2px solid #dc3545'
        }}>
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleRegister}>

        <input
          type="text"
          name="name"
          placeholder="👤 Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
          disabled={loading || success}
        />

        <input
          type="email"
          name="email"
          placeholder="📧 Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
          disabled={loading || success}
        />

        <input
          type="password"
          name="password"
          placeholder="🔑 Create a password"
          value={formData.password}
          onChange={handleChange}
          required
          disabled={loading || success}
        />

        <button className="add-btn" type="submit" disabled={loading || success}>
          {loading ? "Creating account..." : "🎉 Register"}
        </button>

      </form>
    </div>
  );
}

export default Register;