import React, { useContext, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const Settings = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');

  // Placeholder states for form elements
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    desktopAlerts: false,
    weeklyReports: true
  });

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="settings-page">
      <h1 style={{ marginBottom: '24px' }}>Settings</h1>
      
      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        
        {/* Settings Navigation Sidebar */}
        <div style={{ width: '250px', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
          <div 
            onClick={() => setActiveTab('profile')}
            style={{ padding: '16px 20px', cursor: 'pointer', borderBottom: '1px solid var(--border-color)', backgroundColor: activeTab === 'profile' ? 'rgba(59, 130, 246, 0.1)' : 'transparent', color: activeTab === 'profile' ? 'var(--brand-primary)' : 'var(--text-primary)', fontWeight: activeTab === 'profile' ? '600' : '400' }}
          >
            Profile Information
          </div>
          <div 
            onClick={() => setActiveTab('notifications')}
            style={{ padding: '16px 20px', cursor: 'pointer', borderBottom: '1px solid var(--border-color)', backgroundColor: activeTab === 'notifications' ? 'rgba(59, 130, 246, 0.1)' : 'transparent', color: activeTab === 'notifications' ? 'var(--brand-primary)' : 'var(--text-primary)', fontWeight: activeTab === 'notifications' ? '600' : '400' }}
          >
            Notifications
          </div>
          <div 
            onClick={() => setActiveTab('security')}
            style={{ padding: '16px 20px', cursor: 'pointer', backgroundColor: activeTab === 'security' ? 'rgba(59, 130, 246, 0.1)' : 'transparent', color: activeTab === 'security' ? 'var(--brand-primary)' : 'var(--text-primary)', fontWeight: activeTab === 'security' ? '600' : '400' }}
          >
            Security
          </div>
        </div>

        {/* Settings Content Area */}
        <div style={{ flex: 1, backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '32px' }}>
          
          {activeTab === 'profile' && (
            <div>
              <h2 style={{ marginBottom: '24px', fontSize: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>Profile Information</h2>
              <div style={{ display: 'grid', gap: '16px', maxWidth: '400px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Full Name</label>
                  <input type="text" className="form-control" defaultValue={user?.name} disabled />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Email Address</label>
                  <input type="email" className="form-control" defaultValue={user?.email} disabled />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Role / Designation</label>
                  <input type="text" className="form-control" defaultValue={user?.role} disabled />
                </div>
                <button className="btn btn-primary" style={{ marginTop: '16px', width: 'auto', alignSelf: 'flex-start' }} disabled>
                  Edit Profile (Future Feature)
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div>
              <h2 style={{ marginBottom: '24px', fontSize: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>Notification Preferences</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontWeight: '500' }}>Email Alerts</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Receive updates on assigned tasks and deals.</div>
                  </div>
                  <input type="checkbox" checked={notifications.emailAlerts} onChange={() => handleToggle('emailAlerts')} style={{ transform: 'scale(1.5)' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontWeight: '500' }}>Desktop Notifications</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Show popups for incoming customer interactions.</div>
                  </div>
                  <input type="checkbox" checked={notifications.desktopAlerts} onChange={() => handleToggle('desktopAlerts')} style={{ transform: 'scale(1.5)' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontWeight: '500' }}>Weekly Summary Report</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>A digest of closed deals and completed tasks.</div>
                  </div>
                  <input type="checkbox" checked={notifications.weeklyReports} onChange={() => handleToggle('weeklyReports')} style={{ transform: 'scale(1.5)' }} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div>
              <h2 style={{ marginBottom: '24px', fontSize: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>Security Settings</h2>
              <div style={{ display: 'grid', gap: '16px', maxWidth: '400px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Current Password</label>
                  <input type="password" className="form-control" />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>New Password</label>
                  <input type="password" className="form-control" />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Confirm Password</label>
                  <input type="password" className="form-control" />
                </div>
                <button className="btn btn-primary" style={{ marginTop: '16px', width: 'auto', alignSelf: 'flex-start' }} onClick={() => alert("Password changes disabled in MVP")}>
                  Update Password
                </button>
              </div>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default Settings;
