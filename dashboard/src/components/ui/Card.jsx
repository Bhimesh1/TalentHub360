import React from 'react';

const Card = ({ title, children, action, className = '' }) => {
    return (
        <div className={`card-shadow ${className}`} style={{
            backgroundColor: 'var(--bg-white)',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid var(--border-color)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {(title || action) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    {title && <h3 style={{ fontSize: '18px', fontWeight: 600 }}>{title}</h3>}
                    {action}
                </div>
            )}
            <div style={{ flex: 1 }}>
                {children}
            </div>
        </div>
    );
};

export default Card;
