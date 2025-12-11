'use client';

import { useState, useEffect } from 'react';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.scrollY > 500) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    return (
        <button
            onClick={scrollToTop}
            style={{
                position: 'fixed',
                bottom: '30px',
                right: '30px',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-neon, #00ff88)',
                color: 'var(--bg-dark, #0a0a0a)',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0,255,136,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 9999,
                // Animasyon için opacity ve transform
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.8)',
                transition: 'opacity 0.3s ease, transform 0.3s ease',
                pointerEvents: isVisible ? 'auto' : 'none',
            }}
            title="Yukarı Çık"
        >
            ↑
        </button>
    );
}
