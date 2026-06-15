import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function StaffHome() {
  const navigate = useNavigate();
  const [profileName, setProfileName] = useState(localStorage.getItem('userName') || 'Staff Member');
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Welcome to your Workspace, {profileName}</h2>
      <p style={{ color: '#666' }}>Role Assignment: Operational Staff</p>
      
      <div style={{ background: '#f1f1f1', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
        <h3>Profile Settings</h3>
        {isEditing ? (
          <div>
            <input type="text" value={profileName} style={{ padding: '8px', width: '80%' }} onChange={e => setProfileName(e.target.value)} />
            <button onClick={() => { setIsEditing(false); localStorage.setItem('userName', profileName); }} style={{ marginLeft: '10px', padding: '8px' }}>Save</button>
          </div>
        ) : (
          <div>
            <p><strong>Name:</strong> {profileName}</p>
            <button onClick={() => setIsEditing(true)} style={{ padding: '5px 10px' }}>Modify Details</button>
          </div>
        )}
      </div>
      <button onClick={() => { localStorage.clear(); navigate('/'); }} style={{ marginTop: '30px', background: '#333', color: '#fff', padding: '10px' }}>Logout</button>
    </div>
  );
}