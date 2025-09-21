import React, { useState } from 'react';
import LinkInput from './LinkInput';

const ProfileForm = ({ onSubmit }) => {
  const [profileImage, setProfileImage] = useState(null);
  const [profileImagePreview, setProfileImagePreview] = useState(null);
  const [description, setDescription] = useState('');
  const [links, setLinks] = useState([
    { id: Date.now(), logo: null, logoPreview: null, url: '' },
  ]);

  const handleProfileImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setProfileImagePreview(URL.createObjectURL(file));
    }
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleLinkChange = (id, updatedLink) => {
    setLinks((prevLinks) =>
      prevLinks.map((link) => (link.id === id ? { ...link, ...updatedLink } : link))
    );
  };

  const addLink = () => {
    setLinks((prevLinks) => [
      ...prevLinks,
      { id: Date.now(), logo: null, logoPreview: null, url: '' },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      profileImage,
      profileImagePreview,
      description,
      links,
    });
  };

  return (
    <form className="profile-form" onSubmit={handleSubmit}>
      <h2>Create Your Profile</h2>
      <div>
        <label>Profile Image:</label>
        <input type="file" accept="image/*" onChange={handleProfileImageChange} required />
        {profileImagePreview && (
          <img src={profileImagePreview} alt="Profile Preview" className="profile-preview" />
        )}
      </div>
      <div>
        <label>Description:</label>
        <textarea
          value={description}
          onChange={handleDescriptionChange}
          placeholder="Enter description"
          required
        />
      </div>
      <div>
        <h3>Links</h3>
        {links.map((link) => (
          <LinkInput key={link.id} link={link} onChange={handleLinkChange} />
        ))}
        <button type="button" onClick={addLink} className="add-link-button">
          Add Link
        </button>
      </div>
      <button type="submit" className="submit-button">
        Submit
      </button>
    </form>
  );
};

export default ProfileForm;
