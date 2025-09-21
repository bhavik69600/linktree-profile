import React, { useState } from 'react';
import ProfileForm from './components/ProfileForm';
import ProfileView from './components/ProfileView';

function App() {
  const [profileData, setProfileData] = useState(null);

  const handleSubmit = (data) => {
    setProfileData(data);
  };

  const handleEdit = () => {
    setProfileData(null);
  };

  return (
    <div className="App">
      {!profileData ? (
        <ProfileForm onSubmit={handleSubmit} />
      ) : (
        <ProfileView profile={profileData} onEdit={handleEdit} />
      )}
    </div>
  );
}

export default App;
