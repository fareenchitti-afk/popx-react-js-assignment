import { useNavigate } from "react-router-dom";

function CreateAccount() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card create-card">
        <h1>
          Create your <br />
          PopX account
        </h1>

        <label className="input-label">
          Full Name<span className="required">*</span>
        </label>
        <input type="text" placeholder="Full Name" />

        <label className="input-label">
          Phone Number<span className="required">*</span>
        </label>
        <input type="text" placeholder="Phone Number" />

        <label className="input-label">
          Email Address<span className="required">*</span>
        </label>
        <input type="email" placeholder="Email Address" />

        <label className="input-label">
          Password<span className="required">*</span>
        </label>
        <input type="password" placeholder="Password" />

        <label className="input-label">
          Company Name
        </label>
        <input type="text" placeholder="Company Name" />

        <label className="agency-label">
          Are you an Agency?<span className="required">*</span>
        </label>

        <div className="radio-group">
          <label>
            <input type="radio" name="agency" /> Yes
          </label>

          <label>
            <input type="radio" name="agency" /> No
          </label>
        </div>

        <button
          className="create-btn"
          onClick={() => navigate("/account")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default CreateAccount;