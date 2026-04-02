import React from 'react';
import Card from '../components/ui/Card';

const ComingSoon = ({ title }) => {
    return (
        <div>
            <h1 style={{ marginBottom: '24px' }}>{title}</h1>
            <Card>
                <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px', color: 'var(--text-muted)' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Coming Soon</h2>
                    <p>This module is currently under development.</p>
                </div>
            </Card>
        </div>
    );
};

export default ComingSoon;
