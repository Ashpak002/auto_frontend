import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CustomerHome() {
  const navigate = useNavigate();
  const [name, setName] = useState(localStorage.getItem('userName') || 'Valued Customer');
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ background: '#e3f2fd', padding: '30px', borderRadius: '12px' }}>
        <h2>Hello, {name}! Welcome to Customer Home</h2>
        <p>Access your orders, track active shipments, or edit your account configuration profile right here.</p>
        
        <div style={{ background: '#fff', padding: '15px', borderRadius: '6px', marginTop: '20px' }}>
          <h4>Identity Configuration</h4>
          {isEditing ? (
            <>
              <input type="text" value={name} onChange={e => setName(e.target.value)} style={{ padding: '6px' }} />
              <button onClick={() => { setIsEditing(false); localStorage.setItem('userName', name); }} style={{ marginLeft: '10px' }}>Commit Changes</button>
            </>
          ) : (
            <>
              <p>Username Handle: <strong>{name}</strong></p>
              <button onClick={() => setIsEditing(true)}>Edit Profile Profile</button>
            </>
          )}
        </div>
      </div>
      <button onClick={() => { localStorage.clear(); navigate('/'); }} style={{ marginTop: '25px', background: '#dc3545', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px' }}>Log Out</button>
    </div>
  );
}