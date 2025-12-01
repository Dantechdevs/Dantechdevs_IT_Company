import React from 'react';

export default function QuickActionCard({ title, onClick, icon }) {
    return (
        <button className="quick-action" onClick={onClick}>
            <div className="qa-icon">{icon}</div>
            <div className="qa-title">{title}</div>
        </button>
    );
}
