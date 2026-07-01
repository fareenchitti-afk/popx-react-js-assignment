function Login() {
  return (
    <div className="container">
      <div className="card login-card">
        <h1>
          Sign in to your <br />
          PopX account
        </h1>

        <p className="subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <label className="input-label">
          Email Address
        </label>
        <input
          type="email"
          placeholder="Enter email address"
        />

        <label className="input-label">
          Password
        </label>
        <input
          type="password"
          placeholder="Enter password"
        />

        <button className="login-submit-btn">
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;