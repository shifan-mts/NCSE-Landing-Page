const HudPanel = ({ path, className = '', children }) => (
    <div className={`hud-panel hud-corners ${className}`}>
        <div className="hud-bar" aria-hidden="true">
            <span className="hud-dots">
                <i />
                <i />
                <i />
            </span>
            <span className="hidden sm:inline">{path}</span>
            <span>● V.2026</span>
        </div>
        <div className="hud-rule" aria-hidden="true" />
        {children}
    </div>
);

export default HudPanel;
