import React from 'react';
import Card from '../components/ui/Card';
import { Search, Filter, MoreHorizontal } from 'lucide-react';

const candidates = [
    { id: 1, name: 'Alex Thompson', role: 'Nurse (ICU)', stage: 'Interview', match: 98, status: 'Scheduled' },
    { id: 2, name: 'Sarah Chen', role: 'Radiologist', stage: 'Application', match: 76, status: 'Pending Review' },
    { id: 3, name: 'Maria Garcia', role: 'Nurse (Geriatric)', stage: 'Visa Process', match: 92, status: 'Docs Verified' },
    { id: 4, name: 'James Wilson', role: 'Care Assistant', stage: 'Shortlist', match: 85, status: 'Screening' },
    { id: 5, name: 'Fatima Al-Sayed', role: 'Nurse (Pediatric)', stage: 'Offer', match: 95, status: 'Contract Sent' },
];

const StatusPill = ({ status }) => {
    let bg = '#F1F5F9';
    let color = '#64748B';

    if (status === 'Scheduled' || status === 'Contract Sent') {
        bg = '#F0FDF4'; color = '#15803D';
    } else if (status === 'Pending Review') {
        bg = '#FFF7ED'; color = '#C2410C';
    } else if (status === 'Docs Verified') {
        bg = '#EFF6FF'; color = '#1D4ED8';
    }

    return (
        <span style={{
            backgroundColor: bg,
            color: color,
            padding: '4px 12px',
            borderRadius: '100px',
            fontSize: '12px',
            fontWeight: 600
        }}>
            {status}
        </span>
    );
};

const Candidates = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: 700 }}>Candidates</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage and track your applicant pipeline.</p>
                </div>
                <button style={{
                    backgroundColor: 'var(--primary-blue)',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer'
                }}>
                    + Add Candidate
                </button>
            </div>

            <Card>
                <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                    <div style={{
                        flex: 1,
                        position: 'relative',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        overflow: 'hidden'
                    }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search by name, role, or skill..."
                            style={{
                                width: '100%',
                                padding: '10px 10px 10px 40px',
                                border: 'none',
                                outline: 'none',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                    <button style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 16px',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        backgroundColor: 'white',
                        cursor: 'pointer',
                        fontWeight: 500
                    }}>
                        <Filter size={18} /> Filters
                    </button>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <th style={{ textAlign: 'left', padding: '16px', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Name</th>
                            <th style={{ textAlign: 'left', padding: '16px', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Applied Role</th>
                            <th style={{ textAlign: 'left', padding: '16px', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Stage</th>
                            <th style={{ textAlign: 'left', padding: '16px', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Match</th>
                            <th style={{ textAlign: 'left', padding: '16px', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</th>
                            <th style={{ textAlign: 'left', padding: '16px' }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {candidates.map((candidate) => (
                            <tr key={candidate.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                                <td style={{ padding: '16px', fontWeight: 500 }}>{candidate.name}</td>
                                <td style={{ padding: '16px', color: 'var(--text-muted)' }}>{candidate.role}</td>
                                <td style={{ padding: '16px' }}>{candidate.stage}</td>
                                <td style={{ padding: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ height: '6px', width: '60px', backgroundColor: '#F1F5F9', borderRadius: '4px' }}>
                                            <div style={{ height: '100%', width: `${candidate.match}%`, backgroundColor: candidate.match > 90 ? '#16A34A' : '#F59E0B', borderRadius: '4px' }} />
                                        </div>
                                        <span style={{ fontSize: '12px', fontWeight: 600 }}>{candidate.match}%</span>
                                    </div>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    <StatusPill status={candidate.status} />
                                </td>
                                <td style={{ padding: '16px', textAlign: 'right' }}>
                                    <MoreHorizontal size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>

        </div>
    );
};

export default Candidates;
