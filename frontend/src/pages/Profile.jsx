import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    bio: user?.bio || '',
    avatar_url: user?.avatar_url || '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const updated = await apiService.updateProfile(formData);
      setUser(updated);
      setMessage('Profile updated successfully!');
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const avatarStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    backgroundColor: '#4a90e2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '40px',
    color: 'white',
    fontWeight: '700',
    margin: '0 auto 16px',
    overflow: 'hidden',
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '700px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={avatarStyle}>
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              user?.username?.[0]?.toUpperCase() || '?'
            )}
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1a1a2e' }}>
            {user?.full_name || user?.username}
          </h2>
          <p style={{ color: '#888', marginBottom: '8px' }}>@{user?.username}</p>
          <div style={{
            display: 'inline-block',
            backgroundColor: user?.role === 'admin' ? '#f0c040' : '#4a90e2',
            color: 'white',
            padding: '3px 12px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: '600',
            marginBottom: '16px',
          }}>
            {user?.role === 'admin' ? '👑 Administrator' : '👤 User'}
          </div>

          <div style={{
            backgroundColor: '#f8f9fa',
            borderRadius: '10px',
            padding: '20px',
            marginBottom: '20px',
          }}>
            <div style={{ fontSize: '36px', fontWeight: '800', color: '#4a90e2' }}>
              ⭐ {user?.time_credits?.toFixed(1) || '0.0'}
            </div>
            <div style={{ color: '#666', fontSize: '14px', marginTop: '4px' }}>Time Credits Balance</div>
          </div>

          {user?.bio && <p style={{ color: '#555', lineHeight: '1.6', marginBottom: '20px' }}>{user.bio}</p>}

          {message && <p className="success-message mb-4">{message}</p>}
          {error && <p className="error-message mb-4">{error}</p>}

          {!editing ? (
            <button onClick={() => setEditing(true)} className="btn btn-primary">
              Edit Profile
            </button>
          ) : (
            <form onSubmit={handleSave} style={{ textAlign: 'left' }}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
              </div>
              <div className="form-group">
                <label>Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Tell others about yourself..."
                  rows={4}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '15px', resize: 'vertical' }}
                />
              </div>
              <div className="form-group">
                <label>Avatar URL</label>
                <input
                  type="url"
                  name="avatar_url"
                  value={formData.avatar_url}
                  onChange={handleChange}
                  placeholder="https://example.com/avatar.jpg"
                />
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="card">
          <h3 style={{ fontWeight: '700', color: '#1a1a2e', marginBottom: '16px' }}>Account Details</h3>
          <div style={{ display: 'grid', gap: '10px' }}>
            {[
              { label: 'Email', value: user?.email },
              { label: 'Username', value: `@${user?.username}` },
              { label: 'Role', value: user?.role },
              { label: 'Status', value: user?.is_active ? 'Active' : 'Inactive' },
              { label: 'Member Since', value: user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                <span style={{ color: '#888', fontWeight: '500' }}>{label}</span>
                <span style={{ color: '#333', fontWeight: '600' }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
