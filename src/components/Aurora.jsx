const blobs = [
    { left: '-16%', top: '-24%', size: '58vw', color: '45, 212, 191', alpha: 0.5 },
    { right: '-18%', top: '12%', size: '54vw', color: '34, 211, 238', alpha: 0.42 },
    { left: '24%', bottom: '-30%', size: '48vw', color: '110, 231, 183', alpha: 0.38 },
];

const beams = [
    { left: '8%', width: 90, opacity: 0.55 },
    { left: '23%', width: 40, opacity: 0.5 },
    { left: '62%', width: 120, opacity: 0.5 },
    { left: '79%', width: 50, opacity: 0.55 },
    { left: '92%', width: 90, opacity: 0.45 },
];

const crosshairs = [
    { left: '6%', top: '22%' },
    { left: '94%', top: '19%' },
    { left: '4%', top: '70%' },
    { left: '96%', top: '82%' },
    { left: '50%', top: '9%' },
];

const Aurora = () => (
    <div className="aurora" aria-hidden="true">
        {blobs.map((blob, index) => (
            <span
                key={index}
                className="aurora-blob"
                style={{
                    left: blob.left,
                    right: blob.right,
                    top: blob.top,
                    bottom: blob.bottom,
                    width: blob.size,
                    height: blob.size,
                    background: `radial-gradient(closest-side, rgba(${blob.color}, ${blob.alpha}), rgba(${blob.color}, 0))`,
                }}
            />
        ))}
        {beams.map((beam, index) => (
            <span
                key={index}
                className="aurora-beam"
                style={{ left: beam.left, width: beam.width, opacity: beam.opacity }}
            />
        ))}
        {crosshairs.map((mark, index) => (
            <span key={index} className="crosshair" style={{ left: mark.left, top: mark.top }} />
        ))}
        <span className="aurora-grain" />
    </div>
);

export default Aurora;
