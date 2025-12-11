'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isLightMode, setIsLightMode] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            setIsLightMode(true);
            document.body.classList.add('light-mode');
        }
    }, []);

    const toggleTheme = () => {
        setIsLightMode(!isLightMode);
        document.body.classList.toggle('light-mode');
        localStorage.setItem('theme', !isLightMode ? 'light' : 'dark');
    };

    const isHome = pathname === '/';

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        if (isHome) {
            e.preventDefault();
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                setIsOpen(false);
            }
        } else {
            setIsOpen(false);
        }
    };

    const navLinks = [
        { name: 'Ana Sayfa', href: '/#anasayfa', id: 'anasayfa' },
        { name: 'Hakkımızda', href: '/hakkimizda', id: 'hakkimizda' },
        { name: 'Galeri', href: '/#galeri', id: 'galeri' },
        { name: 'Ekibimiz', href: '/#ekip', id: 'ekip' },
        { name: 'Komiteler', href: '/#komiteler', id: 'komiteler' },
        { name: 'Sosyal Medya', href: '/#sosyal', id: 'sosyal' },
        { name: 'Başvuru', href: '/basvuru', id: 'basvuru' },
        { name: 'İletişim', href: '/#iletisim', id: 'iletisim' },
    ];

    return (
        <nav style={{
            position: 'fixed',
            width: '100%',
            top: 0,
            zIndex: 1000,
            background: 'rgba(10, 10, 10, 0.95)',
            backdropFilter: 'blur(10px)',
            borderBottom: '2px solid #1b5e20',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            padding: '1rem 5%',
        }}>
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
                {/* LOGO */}
                <Link
                    href="/"
                    style={{
                        fontFamily: 'var(--font-playfair)',
                        fontSize: '1.8rem',
                        fontWeight: 900,
                        color: '#00ff88',
                        textDecoration: 'none',
                        textShadow: '0 0 20px rgba(0,255,136,0.5)',
                    }}
                >
                    NAAL MECLİS
                </Link>

                {/* DESKTOP MENU */}
                <ul style={{
                    display: 'none',
                    listStyle: 'none',
                    gap: '1.5rem',
                    alignItems: 'center',
                    margin: 0,
                    padding: 0,
                }} className="desktop-menu">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                onClick={(e) => link.href.startsWith('/#') && scrollToSection(e, link.id)}
                                style={{
                                    color: '#e8e8e8',
                                    textDecoration: 'none',
                                    fontSize: '0.95rem',
                                    fontWeight: 500,
                                    transition: 'color 0.3s',
                                }}
                                className="nav-link"
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                    {/* Tema Butonu - Masaüstü */}
                    <li>
                        <button
                            onClick={toggleTheme}
                            style={{
                                background: 'none',
                                border: '1px solid #00ff88',
                                color: '#e8e8e8',
                                padding: '0.4rem 0.8rem',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                transition: 'all 0.3s',
                            }}
                            className="theme-btn"
                        >
                            {isLightMode ? '☀️' : '🌙'}
                        </button>
                    </li>
                </ul>

                {/* MOBILE MENU BUTTON */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        display: 'block',
                        background: 'none',
                        border: 'none',
                        color: '#e8e8e8',
                        fontSize: '1.8rem',
                        cursor: 'pointer',
                    }}
                    className="mobile-menu-btn"
                >
                    {isOpen ? '✕' : '☰'}
                </button>
            </div>

            {/* MOBILE MENU */}
            <div
                style={{
                    position: 'fixed',
                    top: '75px',
                    left: 0,
                    width: '100%',
                    height: 'calc(100vh - 75px)',
                    background: 'rgba(10, 10, 10, 0.98)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2rem',
                    transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
                    transition: 'transform 0.3s ease',
                }}
                className="mobile-menu"
            >
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        onClick={(e) => {
                            if (link.href.startsWith('/#')) scrollToSection(e, link.id);
                            else setIsOpen(false);
                        }}
                        style={{
                            color: '#e8e8e8',
                            textDecoration: 'none',
                            fontSize: '1.3rem',
                            fontWeight: 500,
                        }}
                    >
                        {link.name}
                    </Link>
                ))}

                {/* Theme Toggle in Mobile Menu */}
                <button
                    onClick={toggleTheme}
                    style={{
                        background: 'none',
                        border: '1px solid #00ff88',
                        color: '#e8e8e8',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '1rem',
                    }}
                >
                    {isLightMode ? '☀️ Açık Mod' : '🌙 Koyu Mod'}
                </button>
            </div>

            <style jsx>{`
        @media (min-width: 768px) {
          .desktop-menu {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
          .mobile-menu {
            display: none !important;
          }
        }
        .nav-link:hover {
          color: #00ff88 !important;
        }
      `}</style>
        </nav>
    );
}
