import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    ShieldCheck,
    Building2,
    Users,
    FileText,
    Settings,
    LogOut
} from 'lucide-react';

const AdminSidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Overview', path: '/admin' },
        { icon: ShieldCheck, label: 'Verifications', path: '/admin/verifications' },
        { icon: Building2, label: 'Recruiters', path: '/admin/recruiters' },
        { icon: Users, label: 'All Candidates', path: '/admin/candidates' },
        { icon: FileText, label: 'Audit Logs', path: '/admin/audit' },
    ];

    return (
        <aside style={{
            width: '260px',
            height: '100vh',
            backgroundColor: '#0F172A', // Dark sidebar for Admin
            color: '#F8FAFC',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0
        }}>
            <div style={{ padding: '24px', borderBottom: '1px solid #1E293B' }}>
                <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#FFFFFF' }}>TalentHub360</h1>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: '#94A3B8' }}>Admin Panel</span>
            </div>

            <nav style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/admin'}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            color: isActive ? '#FFFFFF' : '#94A3B8',
                            backgroundColor: isActive ? '#334155' : 'transparent',
                            fontWeight: isActive ? 600 : 500,
                            transition: 'all 0.2s ease'
                        })}
                    >
                        <item.icon size={20} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div style={{ padding: '16px', borderTop: '1px solid #1E293B' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    color: '#94A3B8',
                    cursor: 'pointer'
                }}>
                    <Settings size={20} />
                    Settings
                </div>
            </div>
        </aside>
    );
};

export default AdminSidebar;
