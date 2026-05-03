import React, { useRef, useState } from "react";
import ReviewModal from "./ReviewModal";
import "./ProfilePage.css";

export default function ProfilePage({ onBack }) {
  const fileInputRef = useRef();
  const [fields, setFields] = useState({
    name: "Dipayan",
    phone: "97338",
    address: "Sonepur, Ganjam, Orissa (OR), India (IN), Pin Code:-",
    aadhaar: "XXXX XXXX",
    soil: "AP/2017-18/35499766/"
  });
  const [profilePic, setProfilePic] = useState("/profile1.png");
  const [editingField, setEditingField] = useState(null);
  const [showReview, setShowReview] = useState(false);

  const handleFileChange = e => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => setProfilePic(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleFieldChange = (field, value) => {
    setFields(prev => ({ ...prev, [field]: value }));
  };

  function renderInput(field, label) {
    return (
      <label>
        {label}{" "}
        <span
          className="edit-icon-inline"
          tabIndex={0}
          onClick={() => setEditingField(field)}
          title="Edit"
        >
          ✏️
        </span>
        <input
          type="text"
          value={fields[field]}
          readOnly={editingField !== field}
          onClick={() => setEditingField(field)}
          onFocus={() => setEditingField(field)}
          onChange={e => handleFieldChange(field, e.target.value)}
          onBlur={e => {
            setTimeout(() => {
              if (document.activeElement !== e.target) setEditingField(null);
            }, 100);
          }}
        />
      </label>
    );
  }

  return (
    <div className="profile-bg">
      {showReview && (
        <ReviewModal
          onClose={() => setShowReview(false)}
          onSubmit={({ stars, comment }) => {
            alert(`Thank you! You rated: ${stars} stars\n${comment}`);
          }}
        />
      )}
      <div className="profile-container">
        <button className="profile-back-btn" onClick={onBack}>
          &#8592;
        </button>
        <span className="profile-notification">🔔</span>
        <div className="profile-pic-section">
          <img
            src={profilePic}
            alt="profile"
            className="profile-avatar"
            onError={e => (e.target.src = "https://randomuser.me/api/portraits/men/32.jpg")}
          />
        </div>
        <div className="profile-title-row">
          {editingField === "name" ? (
            <input
              className="profile-edit-input-name"
              type="text"
              value={fields.name}
              onChange={e => handleFieldChange("name", e.target.value)}
              onBlur={e => {
                setTimeout(() => {
                  if (document.activeElement !== e.target) setEditingField(null);
                }, 100);
              }}
              autoFocus
            />
          ) : (
            <>
              <span className="profile-title">{fields.name}</span>
              <span
                className="edit-icon-inline"
                tabIndex={0}
                onClick={() => setEditingField("name")}
                title="Edit Name"
              >
                ✏️
              </span>
            </>
          )}
        </div>
        <div className="profile-id">ID:12345678</div>
        <form
          className="profile-form"
          onSubmit={e => {
            e.preventDefault();
            alert("Profile saved!");
          }}
        >
          {renderInput("phone", "Phone Number")}
          {renderInput("address", "Address")}
          {renderInput("aadhaar", "Aadhaar No.")}
          {renderInput("soil", "Soil Health Card No.")}
          <div className="profile-actions-row">
            <div
              className="profile-upload-box"
              onClick={() => fileInputRef.current.click()}
            >
              <span className="upload-plus">+</span>
              <span>Edit your file</span>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
            </div>
            <button
              type="button"
              className="profile-edit-btn"
              onClick={() => alert("Edit your manual input")}
            >
              <span className="edit-icon">✏️</span>Edit Your Manual Input
            </button>
          </div>
          <button className="profile-save-btn" type="submit">
            Save
          </button>
        </form>
        <button
          className="profile-review-btn"
          onClick={() => setShowReview(true)}
        >
          Write a review <span className="stars-inline">⭐⭐⭐⭐⭐</span>
        </button>
      </div>
    </div>
  );
}