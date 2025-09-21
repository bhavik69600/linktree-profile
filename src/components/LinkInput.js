import React from 'react';

const LinkInput = ({ link, onChange }) => {
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onChange(link.id, {
        logo: file,
        logoPreview: URL.createObjectURL(file),
      });
    }
  };

  const handleUrlChange = (e) => {
    onChange(link.id, { url: e.target.value });
  };

  return (
    <div className="link-input">
      <label>Logo:</label>
      <input type="file" accept="image/*" onChange={handleLogoChange} required={!link.logo} />
      {link.logoPreview && (
        <img src={link.logoPreview} alt="Logo Preview" className="logo-preview" />
      )}
      <label>URL:</label>
      <input
        type="url"
        value={link.url}
        onChange={handleUrlChange}
        placeholder="Enter URL"
        required
      />
    </div>
  );
};

export default LinkInput;
