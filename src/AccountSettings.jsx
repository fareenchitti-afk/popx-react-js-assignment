import React from "react";
import profile from "./assets/profile.jpg";

function AccountSettings() {
  return (
    <div className="container">
      <div className="card account-card">
        <h2 className="account-title">Account Settings</h2>

        <div className="profile-section">
          <div className="profile-image">
            <img
              src={profile}
              alt="Profile"
              className="profile-img"
            />
            <span className="camera-icon">📷</span>
          </div>

          <div className="profile-details">
            <h3>Marry Doe</h3>
            <p>Marry@example.com</p>
          </div>
        </div>

        <p className="account-text">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam.
        </p>

        <hr className="divider" />
      </div>
    </div>
  );
}

export default AccountSettings;