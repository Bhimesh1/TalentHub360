import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import { Search, Filter, Building2, CheckCircle, XCircle, MoreHorizontal, Mail, Phone, ExternalLink } from 'lucide-react';

const MOCK_RECRUITERS = [
    { id: 1, company: 'St. Mary\'s Hospital', type: 'Hospital', contact: 'Dr. Julia Schmidt', email: 'j.schmidt@stmarys.de', status: 'Verified', date: '2023-11-15' },
    { id: 2, company: 'CarePlus Agency', type: 'Agency', contact: 'Thomas Weber', email: 't.weber@careplus.com', status: 'Pending', date: '2023-12-01' },
    { id: 3, company: 'Berlin University Clinic', type: 'Hospital', contact: 'Sarah Meyer', email: 's.meyer@charite.de', status: 'Verified', date: '2023-10-20' },
    { id: 4, company: 'MediStaff Solutions', type: 'Agency', contact: 'Michael Brown', email: 'm.brown@medistaff.eu', status: 'Pending', date: '2023-12-05' },
    { id: 5, company: 'Apex Healthcare', type: 'Agency', contact: 'Laura Wilson', email: 'l.wilson@apex.com', status: 'Suspended', date: '2023-09-12' },
];

const Badge = ({ status }) => {
    let color = '';
    let bg = '';

    switch (status) {
        case 'Verified':
            color = '#15803D';
            bg = '#DCFCE7';
            break;
        case 'Pending':
            color = '#C2410C';
            bg = '#FFEDD5';
            break;
        case 'Suspended':
            color = '#B91C1C';
            bg = '#FEE2E2';
            break;
        default:
            color = '#374151';
            bg = '#F3F4F6';
    }

    return (
        <span style={{
            fontSize: '12px',
            fontWeight: 600,
            color: color,
            backgroundColor: bg,
            padding: '4px 10px',
            borderRadius: '100px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
        }}>
            {status === 'Verified' && <CheckCircle size={12} />}
            {status === 'Pending' && <ClockIcon size={12} />}
            {status === 'Suspended' && <XCircle size={12} />}
            {status}
        </span>
    );
};

// Helper for the badge icon
const ClockIcon = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);

const RecruitersList = () => {
    const [recruiters, setRecruiters] = useState(MOCK_RECRUITERS);

    const handleVerify = (id) => {
        setRecruiters(prev => prev.map(r => r.id === id ? { ...r, status: 'Verified' } : r));
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                <div>
                    <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Recruiter Management</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Oversee registered hospitals and agencies.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button style={{
                        padding: '10px 16px',
                        backgroundColor: 'white',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'pointer'
                    }}>
                        <Filter size={18} /> Filters
                    </button>
                    <button style={{
                        padding: '10px 16px',
                        backgroundColor: '#0271E4',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'pointer'
                    }}>
                        <Building2 size={18} /> Add Entity
                    </button>
                </div>
            </div>

            <Card>
                <div style={{ display: 'flex', alignItems: 'center', padding: '16px', borderBottom: '1px solid #F1F5F9', gap: '16px' }}>
                    <Search size={20} style={{ color: '#94A3B8' }} />
                    <input
                        type="text"
                        placeholder="Search companies..."
                        style={{
                            border: 'none',
                            fontSize: '14px',
                            width: '100%',
                            outline: 'none'
                        }}
                    />
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #E2E8F0', color: '#64748B', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Company</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Type</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Contact Person</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Status</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Joined</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recruiters.map(recruiter => (
                            <tr key={recruiter.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                                <td style={{ padding: '16px', fontWeight: 500, color: '#0F172A' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ width: '32px', height: '32px', backgroundColor: '#F1F5F9', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Building2 size={16} color="#64748B" />
                                        </div>
                                        {recruiter.company}
                                    </div>
                                </td>
                                <td style={{ padding: '16px', color: '#475569' }}>{recruiter.type}</td>
                                <td style={{ padding: '16px' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontSize: '14px', fontWeight: 500, color: '#0F172A' }}>{recruiter.contact}</span>
                                        <span style={{ fontSize: '12px', color: '#64748B' }}>{recruiter.email}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    <Badge status={recruiter.status} />
                                </td>
                                <td style={{ padding: '16px', color: '#64748B', fontSize: '14px' }}>{recruiter.date}</td>
                                <td style={{ padding: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        {recruiter.status === 'Pending' && (
                                            <button
                                                onClick={() => handleVerify(recruiter.id)}
                                                style={{
                                                    padding: '6px 12px',
                                                    backgroundColor: '#0271E4',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '6px',
                                                    fontSize: '12px',
                                                    fontWeight: 600,
                                                    cursor: 'pointer'
                                                }}>
                                                Verify
                                            </button>
                                        )}
                                        <button style={{ padding: '6px', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: '#94A3B8' }}>
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>

        </div>
    );
};

export default RecruitersList;
