import React from 'react';
import { Outlet } from 'react-router-dom';
import RecruiterSidebar from './RecruiterSidebar';
import DemoSwitcher from '../DemoSwitcher';
import { Search, Bell, UserCircle } from 'lucide-react';

const RecruiterLayout = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>
            <RecruiterSidebar />
            <div style={{ marginLeft: '260px', flex: 1, display: 'flex', flexDirection: 'column' }}>

                {/* Recruiter Header */}
                <header style={{
                    height: '72px',
                    backgroundColor: 'var(--bg-white)',
                    borderBottom: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 32px',
                    position: 'sticky',
                    top: 0,
                    zIndex: 10
                }}>
                    <div style={{ position: 'relative', width: '320px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search candidates, jobs..."
                            style={{
                                width: '100%',
                                padding: '10px 10px 10px 40px',
                                borderRadius: '8px',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'var(--bg-main)',
                                fontSize: '14px',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <DemoSwitcher current="recruiter" />
                        <div style={{ position: 'relative', cursor: 'pointer' }}>
                            <Bell size={20} color="var(--text-muted)" />
                            <div style={{
                                position: 'absolute',
                                top: '-2px',
                                right: '-2px',
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--accent-worker-text)',
                                border: '2px solid white'
                            }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>Dr. Julia Schmidt</p>
                                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Charité Berlin</p>
                            </div>
                            <UserCircle size={40} color="var(--primary-blue)" fill="var(--accent-health-bg)" />
                        </div>
                    </div>
                </header>

                <main style={{ padding: '32px', flex: 1, overflowY: 'auto' }}>
                    <Outlet />
                </main>

            </div>
        </div>
    );
};

export default RecruiterLayout;
