import React from 'react';
import Card from '../../components/ui/Card';
import { Calendar, Clock, Video, MapPin, User, CheckCircle, XCircle } from 'lucide-react';

const MOCK_INTERVIEWS = [
    { id: 1, candidate: 'Maria G.', role: 'ICU Nurse', date: '2024-02-08', time: '10:00 AM', type: 'Video', status: 'Scheduled' },
    { id: 2, candidate: 'Ahmed K.', role: 'Surgical Assistant', date: '2024-02-08', time: '2:00 PM', type: 'In-person', location: 'Munich Office', status: 'Scheduled' },
    { id: 3, candidate: 'Sarah L.', role: 'Pediatric Nurse', date: '2024-02-09', time: '11:00 AM', type: 'Video', status: 'Scheduled' },
    { id: 4, candidate: 'John D.', role: 'Care Worker', date: '2024-02-05', time: '3:00 PM', type: 'Video', status: 'Completed' },
];

const InterviewCard = ({ interview }) => (
    <div style={{
        backgroundColor: 'white',
        border: '1px solid #E2E8F0',
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        gap: '20px'
    }}>
        <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: interview.status === 'Completed' ? '#F1F5F9' : '#F0F9FF',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {interview.type === 'Video' ? (
                <Video size={24} color={interview.status === 'Completed' ? '#64748B' : '#0271E4'} />
            ) : (
                <MapPin size={24} color={interview.status === 'Completed' ? '#64748B' : '#0271E4'} />
            )}
        </div>

        <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                <div>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', marginBottom: '4px' }}>
                        {interview.candidate}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#64748B' }}>{interview.role}</p>
                </div>
                <span style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: interview.status === 'Completed' ? '#64748B' : '#15803D',
                    backgroundColor: interview.status === 'Completed' ? '#F1F5F9' : '#DCFCE7',
                    padding: '4px 10px',
                    borderRadius: '100px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                }}>
                    {interview.status === 'Completed' ? <CheckCircle size={12} /> : <Clock size={12} />}
                    {interview.status}
                </span>
            </div>

            <div style={{ display: 'flex', gap: '20px', color: '#64748B', fontSize: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={16} /> {interview.date}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={16} /> {interview.time}
                </div>
                {interview.location && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <MapPin size={16} /> {interview.location}
                    </div>
                )}
            </div>
        </div>

        {interview.status === 'Scheduled' && (
            <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{
                    padding: '8px 16px',
                    backgroundColor: '#0271E4',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 500
                }}>
                    Join
                </button>
                <button style={{
                    padding: '8px 16px',
                    backgroundColor: '#F1F5F9',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 500
                }}>
                    Reschedule
                </button>
            </div>
        )}
    </div>
);

const Interviews = () => {
    const upcoming = MOCK_INTERVIEWS.filter(i => i.status === 'Scheduled');
    const past = MOCK_INTERVIEWS.filter(i => i.status === 'Completed');

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

            <div>
                <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Interviews</h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage your scheduled and past interviews.</p>
            </div>

            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', color: '#0F172A' }}>
                    Upcoming ({upcoming.length})
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {upcoming.map(interview => (
                        <InterviewCard key={interview.id} interview={interview} />
                    ))}
                </div>
            </div>

            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', color: '#0F172A' }}>
                    Past Interviews ({past.length})
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {past.map(interview => (
                        <InterviewCard key={interview.id} interview={interview} />
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Interviews;
