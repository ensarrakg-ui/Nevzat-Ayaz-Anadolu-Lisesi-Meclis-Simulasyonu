'use client';

import Link from 'next/link';

export default function ApplicationPage() {
    return (
        <main style={{ minHeight: '100vh', paddingTop: '120px', paddingBottom: '2rem' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem' }}>
                {/* Geri Dönüş Linki */}
                <Link
                    href="/"
                    className="back-link"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: 'var(--accent-neon)',
                        textDecoration: 'none',
                        fontSize: '1rem',
                        marginBottom: '1.5rem',
                        padding: '0.5rem 1rem',
                        background: 'rgba(46, 139, 87, 0.2)',
                        borderRadius: '30px',
                    }}
                >
                    ← Ana Sayfaya Dön
                </Link>

                {/* Başlık - Ortalanmış */}
                <h1 style={{
                    fontFamily: 'var(--font-playfair)',
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                    fontWeight: 700,
                    color: 'var(--accent-neon)',
                    textAlign: 'center',
                    marginBottom: '2rem',
                }}>
                    Başvuru Formu
                </h1>

                {/* Form Container */}
                <div
                    className="form-container"
                    style={{
                        padding: '0',
                        borderRadius: '20px',
                        border: '1px solid rgba(46, 139, 87, 0.3)',
                        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
                        overflow: 'hidden',
                    }}
                >
                    <iframe
                        src="https://docs.google.com/forms/d/e/1FAIpQLSe4R6-qhzws0onw4v8QTYM4EOYmpQv5Id4CG0d6rZg09wsrkg/viewform?embedded=true"
                        width="100%"
                        height="3000"
                        title="Başvuru Formu"
                        style={{
                            border: 'none',
                            display: 'block',
                            background: '#ffffff',
                        }}
                        scrolling="no"
                    >
                        Yükleniyor...
                    </iframe>
                </div>
            </div>
        </main>
    );
}
