import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import { FileText, CheckCircle, XCircle, Eye, Download, AlertCircle } from 'lucide-react';

const MOCK_VERIFICATIONS = [
    { id: 1, type: 'Nursing License', candidate: 'Maria Gonzalez', submittedBy: 'St. Mary\'s Hospital', date: '2024-02-05', status: 'Pending', urgent: true },
    { id: 2, type: 'B2 Certificate', candidate: 'Ahmed Khan', submittedBy: 'CarePlus Agency', date: '2024-02-04', status: 'Pending', urgent: false },
    { id: 3, type: 'University Degree', candidate: 'Sarah Lee', submittedBy: 'Berlin Clinic', date: '2024-02-03', status: 'Pending', urgent: false },
    { id: 4, type: 'Work Permit', candidate: 'John Doe', submittedBy: 'MediStaff', date: '2024-02-02', status: 'Verified', urgent: false },
];

const VerificationRow = ({ verification, onApprove, onReject }) => (
    <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
        <td style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: verification.urgent ? '#FFF7ED' : '#F0F9FF',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <FileText size={20} color={verification.urgent ? '#EA580C' : '#0271E4'} />
                </div>
                <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>{verification.type}</div>
                    <div style={{ fontSize: '12px', color: '#64748B' }}>{verification.candidate}</div>
                </div>
            </div>
        </td>
        <td style={{ padding: '16px', color: '#64748B', fontSize: '14px' }}>
            {verification.submittedBy}
        </td>
        <td style={{ padding: '16px', color: '#64748B', fontSize: '14px' }}>
            {verification.date}
        </td>
        <td style={{ padding: '16px' }}>
            {verification.urgent && (
                <span style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#EA580C',
                    backgroundColor: '#FFEDD5',
                    padding: '4px 8px',
                    borderRadius: '100px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                }}>
                    <AlertCircle size={12} /> Urgent
                </span>
            )}
        </td>
        <td style={{ padding: '16px' }}>
            <span style={{
                fontSize: '12px',
                fontWeight: 600,
                color: verification.status === 'Verified' ? '#15803D' : '#C2410C',
                backgroundColor: verification.status === 'Verified' ? '#DCFCE7' : '#FFEDD5',
                padding: '4px 10px',
                borderRadius: '100px'
            }}>
                {verification.status}
            </span>
        </td>
        <td style={{ padding: '16px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{
                    padding: '6px 10px',
                    backgroundColor: '#F1F5F9',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '13px',
                    fontWeight: 500
                }}>
                    <Eye size={14} /> View
                </button>
                {verification.status === 'Pending' && (
                    <>
                        <button
                            onClick={() => onApprove(verification.id)}
                            style={{
                                padding: '6px 10px',
                                backgroundColor: '#16A34A',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontSize: '13px',
                                fontWeight: 500
                            }}>
                            <CheckCircle size={14} /> Approve
                        </button>
                        <button
                            onClick={() => onReject(verification.id)}
                            style={{
                                padding: '6px 10px',
                                backgroundColor: '#DC2626',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontSize: '13px',
                                fontWeight: 500
                            }}>
                            <XCircle size={14} /> Reject
                        </button>
                    </>
                )}
            </div>
        </td>
    </tr>
);

const Verifications = () => {
    const [verifications, setVerifications] = useState(MOCK_VERIFICATIONS);

    const handleApprove = (id) => {
        setVerifications(prev => prev.map(v => v.id === id ? { ...v, status: 'Verified' } : v));
    };

    const handleReject = (id) => {
        setVerifications(prev => prev.map(v => v.id === id ? { ...v, status: 'Rejected' } : v));
    };

    const pending = verifications.filter(v => v.status === 'Pending').length;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            <div>
                <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Document Verifications</h1>
                <p style={{ color: 'var(--text-muted)' }}>Review and verify candidate documents.</p>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{
                    padding: '16px 20px',
                    backgroundColor: '#FFF7ED',
                    border: '1px solid #FFEDD5',
                    borderRadius: '12px',
                    flex: 1
                }}>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: '#EA580C', marginBottom: '4px' }}>
                        {pending}
                    </div>
                    <div style={{ fontSize: '14px', color: '#9A3412' }}>Pending Verifications</div>
                </div>
                <div style={{
                    padding: '16px 20px',
                    backgroundColor: '#F0FDF4',
                    border: '1px solid #DCFCE7',
                    borderRadius: '12px',
                    flex: 1
                }}>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: '#16A34A', marginBottom: '4px' }}>
                        {verifications.filter(v => v.status === 'Verified').length}
                    </div>
                    <div style={{ fontSize: '14px', color: '#15803D' }}>Verified This Week</div>
                </div>
            </div>

            <Card>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #E2E8F0', color: '#64748B', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Document</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Submitted By</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Date</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Priority</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Status</th>
                            <th style={{ padding: '16px', fontWeight: 600 }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {verifications.map(verification => (
                            <VerificationRow
                                key={verification.id}
                                verification={verification}
                                onApprove={handleApprove}
                                onReject={handleReject}
                            />
                        ))}
                    </tbody>
                </table>
            </Card>

        </div>
    );
};

export default Verifications;
