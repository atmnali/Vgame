

export function LoadingScreen() {
    return (
        <div className="loading-container">
            <div className="reactor">
                <div className="core"></div>
                <div className="ring ring-1"></div>
                <div className="ring ring-2"></div>
                <div className="ring ring-3"></div>
            </div>
            <h2 className="loading-text">Initializing Systems...</h2>
        </div>
    );
}
