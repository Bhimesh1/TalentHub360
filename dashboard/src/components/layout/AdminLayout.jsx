import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import DemoSwitcher from '../DemoSwitcher';
import { Search, Bell, Shield } from 'lucide-react';

const AdminLayout = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F1F5F9' }}>
            <AdminSidebar />
            <div style={{ marginLeft: '260px', flex: 1, display: 'flex', flexDirection: 'column' }}>

                {/* Admin Header */}
                <header style={{
                    height: '72px',
                    backgroundColor: '#FFFFFF',
                    borderBottom: '1px solid #E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 32px',
                    position: 'sticky',
                    top: 0,
                    zIndex: 10
                }}>
                    <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A' }}>Admin Control Center</h2>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <DemoSwitcher current="admin" />
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>System Admin</p>
                                <p style={{ fontSize: '12px', color: '#64748B' }}>TalentHub360</p>
                            </div>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#0F172A',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                            }}>
                                <Shield size={20} />
                            </div>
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

export default AdminLayout;
