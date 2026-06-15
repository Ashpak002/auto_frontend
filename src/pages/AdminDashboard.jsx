import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [staffData, setStaffData] = useState({ name: '', email: '', password: '', role: 'Staff' });
  const [msg, setMsg] = useState('');

  const handleCreateStaff = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/register', staffData);
      setMsg('Staff user generated successfully!');
      setStaffData({ name: '', email: '', password: '', role: 'Staff' });
    } catch (err) {
      setMsg('Failed to create staff member.');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <h1>Admin Control Panel</h1>
        <button onClick={handleLogout} style={{ background: '#dc3545', color: '#fff', border: 'none', padding: '10px 15px', borderRadius: '5px' }}>Logout</button>
      </div>

      {/* Grid Layout containing analytics and components */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginTop: '20px' }}>
        
        {/* Mock Analytics Blocks / Graphs */}
        <div>
          <h3>System Analytics & Performance</h3>
          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
            <div style={cardStyle}><h4>Users Active</h4><p style={{fontSize: '24px'}}>1,248</p></div>
            <div style={cardStyle}><h4>Server Load</h4><p style={{fontSize: '24px'}}>14%</p></div>
            <div style={cardStyle}><h4>Revenue Generated</h4><p style={{fontSize: '24px'}}>$14,205</p></div>
          </div>
          <div style={{ height: '200px', background: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #ccc' }}>
            [Interactive Component: Analytics Graph Canvas Placeholder]
          </div>
        </div>

        {/* Administration Creation Utility Box */}
        <div style={{ background: '#fdfdfd', border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
          <h3>Provision New Staff User</h3>
          {msg && <p style={{ color: 'green' }}>{msg}</p>}
          <form onSubmit={handleCreateStaff}>
            <input type="text" placeholder="Staff Name" required value={staffData.name} style={inputStyle} onChange={e => setStaffData({...staffData, name: e.target.value})} />
            <input type="email" placeholder="Staff Corporate Email" required value={staffData.email} style={inputStyle} onChange={e => setStaffData({...staffData, email: e.target.value})} />
            <input type="password" placeholder="Temporary Password" required value={staffData.password} style={inputStyle} onChange={e => setStaffData({...staffData, password: e.target.value})} />
            <button type="submit" style={{ width: '100%', background: '#28a745', color: '#fff', border: 'none', padding: '10px', cursor: 'pointer' }}>Create Profile</button>
          </form>
        </div>

      </div>
    </div>
  );
}

const cardStyle = { flex: 1, background: '#e9ecef', padding: '15px', borderRadius: '6px', textAlign: 'center' };
const inputStyle = { width: '100%', padding: '8px', margin: '8px 0', boxSizing: 'border-box' };