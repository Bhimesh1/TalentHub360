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

const RecruiterSidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/recruiter' },
        { icon: Store, label: 'Marketplace', path: '/recruiter/marketplace' },
        { icon: Briefcase, label: 'Jobs', path: '/recruiter/jobs' },
        { icon: Users, label: 'Candidates', path: '/recruiter/candidates' },
        { icon: Calendar, label: 'Interviews', path: '/recruiter/interviews' },
        { icon: CreditCard, label: 'Billing', path: '/recruiter/billing' },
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
                <h1 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary-blue)' }}>TalentHub360</h1>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Recruiter View</span>
            </div>

            <nav style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/recruiter'} // Only match exact for root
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
                    to="/recruiter/settings"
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
            </div>
        </aside>
    );
};

export default RecruiterSidebar;
