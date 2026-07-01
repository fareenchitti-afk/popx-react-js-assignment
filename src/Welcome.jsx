import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card welcome-card">
        <div className="welcome-content">
          <h1>Welcome to PopX</h1>

          <p className="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <button
            className="create-btn"
            onClick={() => navigate("/create")}
          >
            Create Account
          </button>

          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Welcome;