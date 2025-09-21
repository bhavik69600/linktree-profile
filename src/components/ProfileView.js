import React from 'react';

const ProfileView = ({ profile, onEdit }) => {
  const { profileImagePreview, description, links } = profile;

  return (
    <div className="profile-view">
      <img src={profileImagePreview} alt="Profile" className="profile-image" />
      <h2>{description}</h2>
      <div className="links-container">
        {links.map((link) => (
          <div key={link.id} className="link-item">
            {link.logoPreview && (
              <img src={link.logoPreview} alt="Logo" className="link-logo" />
            )}
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              <button className="visit-button">Visit</button>
            </a>
          </div>
        ))}
      </div>
      <button onClick={onEdit} className="edit-button">
        Edit Profile
      </button>
    </div>
  );
};

export default ProfileView;
