const SectionTitle = ({ title, subtitle, eyebrow, center = false }) => (
    <div className={center ? 'text-center' : ''}>
        {eyebrow && (
            <p className="mb-3 font-mono text-sm tracking-widest text-accent">{eyebrow}</p>
        )}
        <span className={`accent-line mb-5 ${center ? 'mx-auto' : ''}`} />
        <h2 className="mb-3">{title}</h2>
        {subtitle && <p className={`max-w-2xl ${center ? 'mx-auto' : ''}`}>{subtitle}</p>}
    </div>
);

export default SectionTitle;
