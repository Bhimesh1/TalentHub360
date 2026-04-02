import React from 'react';
import Card from '../../components/ui/Card';
import { Plus, Search, Briefcase, MapPin, Clock, Users, Eye, Edit } from 'lucide-react';

const MOCK_JOBS = [
    { id: 1, title: 'Senior ICU Nurse', location: 'Munich', type: 'Full-time', applicants: 24, status: 'Active', posted: '2 days ago' },
    { id: 2, title: 'Geriatric Care Specialist', location: 'Berlin', type: 'Full-time', applicants: 18, status: 'Active', posted: '5 days ago' },
    { id: 3, title: 'Surgical Assistant', location: 'Hamburg', type: 'Contract', applicants: 12, status: 'Active', posted: '1 week ago' },
    { id: 4, title: 'Pediatric Nurse', location: 'Frankfurt', type: 'Full-time', applicants: 31, status: 'Draft', posted: '3 days ago' },
];

const JobCard = ({ job }) => (
    <div style={{
        backgroundColor: 'white',
        border: '1px solid #E2E8F0',
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'start'
    }}>
        <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A' }}>{job.title}</h3>
                <span style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: job.status === 'Active' ? '#15803D' : '#64748B',
                    backgroundColor: job.status === 'Active' ? '#DCFCE7' : '#F1F5F9',
                    padding: '4px 8px',
                    borderRadius: '100px'
                }}>
                    {job.status}
                </span>
            </div>

            <div style={{ display: 'flex', gap: '24px', marginBottom: '16px', color: '#64748B', fontSize: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={16} /> {job.location}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Briefcase size={16} /> {job.type}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={16} /> {job.posted}
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={16} color="#0271E4" />
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#0271E4' }}>
                    {job.applicants} applicants
                </span>
            </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{
                padding: '8px 12px',
                backgroundColor: '#F1F5F9',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '14px',
                fontWeight: 500
            }}>
                <Eye size={16} /> View
            </button>
            <button style={{
                padding: '8px 12px',
                backgroundColor: '#0271E4',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '14px',
                fontWeight: 500
            }}>
                <Edit size={16} /> Edit
            </button>
        </div>
    </div>
);

const Jobs = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                <div>
                    <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Jobs Management</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Create and manage your job postings.</p>
                </div>
                <button style={{
                    padding: '12px 20px',
                    backgroundColor: '#0271E4',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}>
                    <Plus size={20} /> Create Job Posting
                </button>
            </div>

            <div style={{ position: 'relative', maxWidth: '500px' }}>
                <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                    type="text"
                    placeholder="Search jobs..."
                    style={{
                        width: '100%',
                        padding: '12px 12px 12px 48px',
                        borderRadius: '12px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'white',
                        fontSize: '14px',
                        outline: 'none'
                    }}
                />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {MOCK_JOBS.map(job => (
                    <JobCard key={job.id} job={job} />
                ))}
            </div>

        </div>
    );
};

export default Jobs;
