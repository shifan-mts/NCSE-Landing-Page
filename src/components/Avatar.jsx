import { useState } from 'react';

const getInitials = (name) =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase();

const Avatar = ({ src, name, size = 112, className = '' }) => {
    const [failed, setFailed] = useState(false);
    const showImage = Boolean(src) && !failed;

    return (
        <div
            className={`avatar-ring ${className}`}
            style={{ width: size + 8, height: size + 8 }}
        >
            {showImage ? (
                <img
                    src={src}
                    alt={name}
                    loading="lazy"
                    onError={() => setFailed(true)}
                    className="avatar-img"
                />
            ) : (
                <div
                    className="avatar-fallback"
                    style={{ fontSize: Math.round(size / 3) }}
                    role="img"
                    aria-label={name}
                >
                    {getInitials(name)}
                </div>
            )}
        </div>
    );
};

export default Avatar;
