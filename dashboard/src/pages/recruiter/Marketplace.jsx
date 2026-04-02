import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import { Search, Filter, MapPin, Briefcase, Clock, Star, Lock } from 'lucide-react';

const MOCK_CANDIDATES = [
    { id: 101, role: 'ICU Nurse', experience: '5 years', location: 'Munich', match: 95, availability: 'Immediate' },
    { id: 102, role: 'Geriatric Nurse', experience: '3 years', location: 'Berlin', match: 88, availability: '1 Month' },
    { id: 103, role: 'Surgical Assistant', experience: '7 years', location: 'Hamburg', match: 92, availability: 'Immediate' },
    { id: 104, role: 'Pediatric Nurse', experience: '4 years', location: 'Frankfurt', match: 85, availability: '2 Months' },
    { id: 105, role: 'Care Worker', experience: '2 years', location: 'Stuttgart', match: 80, availability: 'Immediate' },
    { id: 106, role: 'Radiology Tech', experience: '6 years', location: 'Cologne', match: 98, availability: 'Immediate' },
];

const CandidateCard = ({ candidate, onClick }) => (
    <div
        onClick={onClick}
        style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            overflow: 'hidden',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            position: 'relative'
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
        }}
    >
        {/* Header with Blurred Avatar Effect */}
        <div style={{ height: '80px', background: 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)', position: 'relative' }}>
            <div style={{
                position: 'absolute',
                bottom: '-24px',
                left: '20px',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: '#CBD5E1',
                border: '3px solid white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                // Simulate blur
                filter: 'blur(1px)'
            }}>
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', backgroundColor: '#94A3B8' }}></div>
            </div>
            <div style={{ position: 'absolute', right: '12px', top: '12px', backgroundColor: 'rgba(255,255,255,0.8)', padding: '4px 8px', borderRadius: '100px', fontSize: '12px', fontWeight: 600, color: '#0271E4', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Star size={12} fill="#0271E4" /> {candidate.match}% Match
            </div>
        </div>

        {/* Content */}
        <div style={{ padding: '32px 20px 20px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)' }}>{candidate.role}</h3>
                <Lock size={14} color="#64748B" />
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                Candidate #{candidate.id}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#475569' }}>
                    <Briefcase size={14} className="text-gray-400" /> {candidate.experience} exp
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#475569' }}>
                    <MapPin size={14} className="text-gray-400" /> Wants: {candidate.location}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#475569' }}>
                    <Clock size={14} className="text-gray-400" /> {candidate.availability}
                </div>
            </div>

            <button style={{
                width: '100%',
                padding: '10px',
                backgroundColor: '#F1F5F9',
                color: '#0F172A',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
            }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#E2E8F0'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#F1F5F9'}
            >
                View Profile
            </button>
        </div>
    </div>
);

const Marketplace = () => {
    const navigate = useNavigate();

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                <div>
                    <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Marketplace</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Discover pre-vetted candidates ready for placement.</p>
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
                </div>
            </div>

            {/* Search Bar */}
            <div style={{ position: 'relative', maxWidth: '600px' }}>
                <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                    type="text"
                    placeholder="Search by role, skill, or location..."
                    style={{
                        width: '100%',
                        padding: '14px 14px 14px 50px',
                        borderRadius: '12px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'white',
                        fontSize: '16px',
                        outline: 'none',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                    }}
                />
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', marginTop: '8px' }}>
                {MOCK_CANDIDATES.map(candidate => (
                    <CandidateCard
                        key={candidate.id}
                        candidate={candidate}
                        onClick={() => navigate(`/recruiter/candidate/${candidate.id}`)}
                    />
                ))}
            </div>

        </div>
    );
};

export default Marketplace;
