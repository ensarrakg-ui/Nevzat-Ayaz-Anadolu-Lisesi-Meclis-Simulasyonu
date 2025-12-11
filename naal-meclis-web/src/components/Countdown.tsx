'use client';

import { useState, useEffect } from 'react';

export default function Countdown() {
    const [timeLeft, setTimeLeft] = useState({
        days: '--',
        hours: '--',
        minutes: '--',
        seconds: '--',
    });

    useEffect(() => {
        // Target Date: January 24, 2026, 09:00:00
        const eventDate = new Date(2026, 0, 24, 9, 0, 0).getTime();

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = eventDate - now;

            if (distance < 0) {
                setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            setTimeLeft({
                days: days < 10 ? `0${days}` : days.toString(),
                hours: hours < 10 ? `0${hours}` : hours.toString(),
                minutes: minutes < 10 ? `0${minutes}` : minutes.toString(),
                seconds: seconds < 10 ? `0${seconds}` : seconds.toString(),
            });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div id="countdown" style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-neon)', fontFamily: 'var(--font-playfair)' }}>
                    {timeLeft.days}
                </div>
                <div style={{ color: 'var(--text-silver)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Gün
                </div>
            </div>
            <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-neon)', fontFamily: 'var(--font-playfair)' }}>
                    {timeLeft.hours}
                </div>
                <div style={{ color: 'var(--text-silver)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Saat
                </div>
            </div>
            <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-neon)', fontFamily: 'var(--font-playfair)' }}>
                    {timeLeft.minutes}
                </div>
                <div style={{ color: 'var(--text-silver)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Dakika
                </div>
            </div>
            <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-neon)', fontFamily: 'var(--font-playfair)' }}>
                    {timeLeft.seconds}
                </div>
                <div style={{ color: 'var(--text-silver)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Saniye
                </div>
            </div>
        </div>
    );
}
