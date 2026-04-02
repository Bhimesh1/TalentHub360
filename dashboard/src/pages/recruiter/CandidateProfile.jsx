import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import {
    MapPin,
    Briefcase,
    Clock,
    GraduationCap,
    Languages,
    FileText,
    ShieldCheck,
    Unlock,
    ChevronLeft,
    CheckCircle,
    Download,
    Calendar,
    Lock
} from 'lucide-react';

const CandidateProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [unlocking, setUnlocking] = useState(false);

    const handleUnlock = () => {
        setUnlocking(true);
        // Simulate API call
        setTimeout(() => {
            setIsUnlocked(true);
            setUnlocking(false);
        }, 1500);
    };

    // Mock Data dependent on ID
    const candidate = {
        id: id,
        role: "ICU Specialist Nurse",
        location: "Berlin, Germany",
        experience: "5 Years",
        availability: "Immediate",
        match: 95,
        skills: ["Trauma Care", "Ventilation Management", "Patient Monitoring", "Emergency Response"],
        languages: ["German (B2)", "English (C1)", "Spanish (Native)"],
        education: "Bachelor of Nursing, University of Madrid",

        // Hidden Fields
        fullName: "Maria Gonzalez",
        email: "maria.gonzalez@example.com",
        phone: "+49 151 12345678"
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Back Button */}
            <button
                onClick={() => navigate('/recruiter/marketplace')}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontWeight: 500 }}
            >
                <ChevronLeft size={20} /> Back to Marketplace
            </button>

            {/* Header Card */}
            <div style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                padding: '32px',
                display: 'flex',
                gap: '32px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Avatar Area */}
                <div style={{ position: 'relative' }}>
                    <div style={{
                        width: '120px',
                        height: '120px',
                        borderRadius: '50%',
                        backgroundColor: '#E2E8F0',
                        overflow: 'hidden',
                        border: '4px solid white',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        filter: isUnlocked ? 'none' : 'blur(4px)'
                    }}>
                        {isUnlocked && <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                        {!isUnlocked && <div style={{ width: '100%', height: '100%', backgroundColor: '#94A3B8' }} />}
                    </div>
                    {isUnlocked && (
                        <div style={{ position: 'absolute', bottom: '0', right: '0', backgroundColor: '#16A34A', border: '3px solid white', borderRadius: '50%', padding: '6px' }}>
                            <ShieldCheck size={16} color="white" />
                        </div>
                    )}
                </div>

                {/* Info Area */}
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                {isUnlocked ? candidate.fullName : `Candidate #${candidate.id}`}
                                {!isUnlocked && <span style={{ fontSize: '12px', backgroundColor: '#F1F5F9', color: '#64748B', padding: '4px 8px', borderRadius: '100px', fontWeight: 600 }}>Masked Profile</span>}
                                {isUnlocked && <span style={{ fontSize: '12px', backgroundColor: '#DCFCE7', color: '#15803D', padding: '4px 8px', borderRadius: '100px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle size={12} /> Verified</span>}
                            </h1>
                            <p style={{ fontSize: '18px', color: 'var(--primary-blue)', fontWeight: 500, marginBottom: '16px' }}>{candidate.role}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '32px', fontWeight: 800, color: '#0F172A' }}>{candidate.match}%</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Match Score</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569' }}>
                            <MapPin size={18} /> {candidate.location}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569' }}>
                            <Briefcase size={18} /> {candidate.experience}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569' }}>
                            <Clock size={18} /> {candidate.availability}
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <Card title="Professional Summary">
                        {isUnlocked ? (
                            <p style={{ lineHeight: '1.6', color: '#334155' }}>
                                Experienced ICU Nurse with over 5 years of critical care experience in high-volume hospitals.
                                Specialized in post-operative cardiac care and trauma management.
                                Certified in Advanced Life Support (ALS) and fluent in medical German terminology.
                                Looking for a long-term position in a university hospital environment.
                            </p>
                        ) : (
                            <div style={{ position: 'relative' }}>
                                <p style={{ lineHeight: '1.6', color: '#334155', filter: 'blur(4px)', userSelect: 'none' }}>
                                    Experienced ICU Nurse with over 5 years of critical care experience in high-volume hospitals.
                                    Specialized in post-operative cardiac care and trauma management.
                                    Certified in Advanced Life Support (ALS) and fluent in medical German terminology.
                                    Looking for a long-term position in a university hospital environment.
                                </p>
                                <div style={{
                                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    backgroundColor: 'rgba(255,255,255,0.6)'
                                }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                        <Unlock size={24} color="#64748B" />
                                        <span style={{ fontWeight: 600, color: '#64748B' }}>Unlock to read full summary</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </Card>

                    <Card title="Skills & Education">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <div>
                                <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#64748B', marginBottom: '12px' }}>KEY COMPETENCIES</h4>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {candidate.skills.map(skill => (
                                        <span key={skill} style={{ backgroundColor: '#F1F5F9', padding: '6px 12px', borderRadius: '8px', fontSize: '14px', fontWeight: 500, color: '#0F172A' }}>{skill}</span>
                                    ))}
                                </div>
                            </div>
                            <div style={{ height: '1px', backgroundColor: '#E2E8F0' }} />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                                <div>
                                    <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#64748B', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <GraduationCap size={16} /> EDUCATION
                                    </h4>
                                    <p style={{ fontWeight: 500 }}>{candidate.education}</p>
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#64748B', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Languages size={16} /> LANGUAGES
                                    </h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        {candidate.languages.map(lang => (
                                            <span key={lang} style={{ fontSize: '14px', fontWeight: 500 }}>{lang}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <Card title="Documentation Status">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <FileText size={16} color="#0271E4" />
                                    <span style={{ fontSize: '14px', fontWeight: 500 }}>CV / Resume</span>
                                </div>
                                {isUnlocked ? (
                                    <Download size={16} style={{ cursor: 'pointer', color: '#64748B' }} />
                                ) : (
                                    <Lock size={14} color="#94A3B8" />
                                )}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <FileText size={16} color="#0271E4" />
                                    <span style={{ fontSize: '14px', fontWeight: 500 }}>B2 Certificate</span>
                                </div>
                                {isUnlocked ? (
                                    <CheckCircle size={16} color="#16A34A" />
                                ) : (
                                    <Lock size={14} color="#94A3B8" />
                                )}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <FileText size={16} color="#0271E4" />
                                    <span style={{ fontSize: '14px', fontWeight: 500 }}>Nursing License</span>
                                </div>
                                {isUnlocked ? (
                                    <CheckCircle size={16} color="#16A34A" />
                                ) : (
                                    <Lock size={14} color="#94A3B8" />
                                )}
                            </div>
                        </div>
                    </Card>

                    {/* Action Card */}
                    <div style={{
                        backgroundColor: isUnlocked ? '#F0FDF4' : '#F0F9FF',
                        borderRadius: '16px',
                        padding: '24px',
                        border: isUnlocked ? '1px solid #BBF7D0' : '1px solid #BAE6FD',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px'
                    }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 700, color: isUnlocked ? '#166534' : '#0369A1' }}>
                            {isUnlocked ? "Ready to Interview?" : "Interested in this candidate?"}
                        </h3>
                        <p style={{ fontSize: '14px', color: isUnlocked ? '#15803D' : '#075985' }}>
                            {isUnlocked ? "You can now contact the candidate directly or request an interview through the platform." : "Unlock the full profile to see contact details, download documents, and request an interview."}
                        </p>

                        {isUnlocked ? (
                            <button style={{
                                width: '100%',
                                padding: '12px',
                                backgroundColor: '#16A34A',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                fontWeight: 600,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px'
                            }}>
                                <Calendar size={18} /> Schedule Interview
                            </button>
                        ) : (
                            <button
                                onClick={handleUnlock}
                                disabled={unlocking}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    backgroundColor: '#0271E4',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    fontWeight: 600,
                                    cursor: unlocking ? 'wait' : 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px'
                                }}>
                                {unlocking ? "Unlocking..." : <><Unlock size={18} /> Unlock Profile</>}
                            </button>
                        )}

                        {!isUnlocked && (
                            <p style={{ textAlign: 'center', fontSize: '12px', color: '#64748B' }}>Cost: 1 Credit (5 Remaining)</p>
                        )}
                    </div>
                </div>

            </div>

        </div>
    );
};

export default CandidateProfile;
