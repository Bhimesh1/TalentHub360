import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Store,
    Briefcase,
    Users,
    Calendar,
    CreditCard,
    Settings,
    LogOut
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Store, label: 'Marketplace', path: '/marketplace' },
        { icon: Briefcase, label: 'Jobs', path: '/jobs' },
        { icon: Users, label: 'Candidates', path: '/candidates' },
        { icon: Calendar, label: 'Interviews', path: '/interviews' },
        { icon: CreditCard, label: 'Billing', path: '/billing' },
    ];

    return (
        <aside style={{
            width: '260px',
            height: '100vh',
            backgroundColor: 'var(--bg-white)',
            borderRight: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0
        }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
                <h1 style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    color: 'var(--primary-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}>
                    TalentHub360
                </h1>
            </div>

            <nav style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)',
                            backgroundColor: isActive ? 'var(--accent-health-bg)' : 'transparent',
                            fontWeight: isActive ? 600 : 500,
                            transition: 'all 0.2s ease'
                        })}
                    >
                        <item.icon size={20} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div style={{ padding: '16px', borderTop: '1px solid var(--border-color)' }}>
                <NavLink
                    to="/settings"
                    style={({ isActive }) => ({
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)',
                        backgroundColor: isActive ? 'var(--accent-health-bg)' : 'transparent',
                        marginBottom: '8px'
                    })}
                >
                    <Settings size={20} />
                    Settings
                </NavLink>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    color: 'var(--text-muted)',
                    cursor: 'pointer'
                }}>
                    <LogOut size={20} />
                    <span>Log out</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
