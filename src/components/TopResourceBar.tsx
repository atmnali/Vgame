
import type { Resources } from '../types';

interface TopResourceBarProps {
    resources: Resources;
    cycle: number;
}

export function TopResourceBar({ resources, cycle }: TopResourceBarProps) {
    return (
        <div className="top-bar">
            <div className="top-resource">
                <span className="res-label">Metal</span>
                <span className="res-value">{Math.floor(resources.metal).toLocaleString()}</span>
            </div>
            <div className="top-resource">
                <span className="res-label">Crystal</span>
                <span className="res-value">{Math.floor(resources.crystal).toLocaleString()}</span>
            </div>
            <div className="top-resource">
                <span className="res-label">Deuterium</span>
                <span className="res-value">{Math.floor(resources.deuterium).toLocaleString()}</span>
            </div>
            <div className="top-resource">
                <span className="res-label">Energy</span>
                <span className="res-value">{resources.energy.toLocaleString()}</span>
            </div>
            <div className="top-resource" style={{ marginLeft: 'auto' }}>
                <span className="res-label">Cycle</span>
                <span className="res-value" style={{ color: '#90d659' }}>{cycle}</span>
            </div>
        </div>
    );
}
