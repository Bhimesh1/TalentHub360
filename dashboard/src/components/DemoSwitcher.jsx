import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Repeat } from 'lucide-react';

const DemoSwitcher = ({ current }) => {
    const navigate = useNavigate();

    const togglePersona = () => {
        if (current === 'recruiter') {
            navigate('/admin');
        } else {
            navigate('/recruiter');
        }
    };

    return (
        <button
            onClick={togglePersona}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                backgroundColor: current === 'recruiter' ? '#0F172A' : '#0271E4',
                color: 'white',
                border: 'none',
                borderRadius: '100px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 600,
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.2s',
            }}
        >
            <Repeat size={14} />
            Switch to {current === 'recruiter' ? 'Admin' : 'Recruiter'}
        </button>
    );
};

export default DemoSwitcher;
