

export function GalaxyView() {
    const systems = Array.from({ length: 15 }, (_, i) => i + 1);

    return (
        <div className="view-container">
            <h1>Galaxy View [1:1]</h1>
            <div style={{
                background: 'rgba(22, 27, 45, 0.95)',
                border: '1px solid #2d3748',
                borderRadius: '4px'
            }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', color: '#e0e0e0' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #333', background: '#1f253a' }}>
                            <th style={{ padding: '12px', textAlign: 'center' }}>Pos</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Planet</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Player</th>
                            <th style={{ padding: '12px', textAlign: 'right' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {systems.map(pos => (
                            <tr key={pos} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <td style={{ padding: '10px', textAlign: 'center', color: '#8492a6' }}>{pos}</td>
                                <td style={{ padding: '10px' }}>
                                    {pos === 1 ? <span style={{ color: '#90d659' }}>Colony Prime (Homeworld)</span> : <span style={{ color: '#4a5568' }}>Empty Space</span>}
                                </td>
                                <td style={{ padding: '10px' }}>
                                    {pos === 1 ? <span style={{ color: '#3b82f6' }}>Commander</span> : '-'}
                                </td>
                                <td style={{ padding: '10px', textAlign: 'right' }}>
                                    {pos !== 1 && <button style={{ fontSize: '0.7rem', padding: '4px 8px' }} disabled>Colonize</button>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
