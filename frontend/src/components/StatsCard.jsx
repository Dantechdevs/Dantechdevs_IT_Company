import React from 'react';

export default function StatsCard({ title, value, subtitle, icon }) {
    return (
        <div className="stats-card">
            <div className="stats-left">
                <div className="stats-title">{title}</div>
                <div className="stats-value">{value}</div>
                {subtitle && <div className="stats-sub">{subtitle}</div>}
            </div>
            {icon && <div className="stats-icon">{icon}</div>}
        </div>
    );
}
