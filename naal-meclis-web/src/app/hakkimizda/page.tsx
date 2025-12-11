'use client';

import Link from 'next/link';

export default function HakkimizdaPage() {
    return (
        <main style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '4rem' }}>
            <Link
                href="/"
                style={{
                    position: 'absolute',
                    top: '90px',
                    left: '5%',
                    color: 'var(--accent-neon)',
                    textDecoration: 'none',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                }}
            >
                ← Ana Sayfaya Dön
            </Link>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%' }}>
                {/* Başlık */}
                <h1 style={{
                    fontFamily: 'var(--font-playfair)',
                    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                    fontWeight: 700,
                    color: 'var(--accent-neon)',
                    textAlign: 'center',
                    marginBottom: '3rem',
                }}>
                    Hakkımızda
                </h1>

                {/* Kartlar */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    marginBottom: '4rem',
                }}>
                    {/* Hakkımızda Kartı */}
                    <div style={{
                        background: 'var(--card-bg)',
                        padding: '2rem',
                        borderRadius: '20px',
                        border: '1px solid rgba(46, 139, 87, 0.3)',
                        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
                    }}>
                        <h3 style={{
                            fontFamily: 'var(--font-playfair)',
                            fontSize: '1.8rem',
                            color: 'var(--accent-neon)',
                            marginBottom: '1rem',
                        }}>
                            Hakkımızda
                        </h3>
                        <p style={{ color: 'var(--text-silver)', lineHeight: 1.8, fontSize: '1.1rem' }}>
                            NAAL MECLİS; TBMM'nin bir simülasyonu olup, Türkiye çapında yaşanan olayları konu edinen, yasa tasarılarının tartışıldığı prestijli bir organizasyondur.
                        </p>
                    </div>

                    {/* Misyon Kartı */}
                    <div style={{
                        background: 'var(--card-bg)',
                        padding: '2rem',
                        borderRadius: '20px',
                        border: '1px solid rgba(46, 139, 87, 0.3)',
                        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
                    }}>
                        <h3 style={{
                            fontFamily: 'var(--font-playfair)',
                            fontSize: '1.8rem',
                            color: 'var(--accent-neon)',
                            marginBottom: '1rem',
                        }}>
                            Misyon
                        </h3>
                        <p style={{ color: 'var(--text-silver)', lineHeight: 1.8, fontSize: '1.1rem' }}>
                            Öğrencilere yasama sürecini öğretmek, hukuk alanına ilgi duyanlara deneyim kazandırmak ve özgüven aşılamak.
                        </p>
                    </div>

                    {/* Vizyon Kartı */}
                    <div style={{
                        background: 'var(--card-bg)',
                        padding: '2rem',
                        borderRadius: '20px',
                        border: '1px solid rgba(46, 139, 87, 0.3)',
                        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
                    }}>
                        <h3 style={{
                            fontFamily: 'var(--font-playfair)',
                            fontSize: '1.8rem',
                            color: 'var(--accent-neon)',
                            marginBottom: '1rem',
                        }}>
                            Vizyon
                        </h3>
                        <p style={{ color: 'var(--text-silver)', lineHeight: 1.8, fontSize: '1.1rem' }}>
                            Bilinçli, araştıran ve sorgulayan gençleri tek bir çatı altında toplamak.
                        </p>
                    </div>
                </div>

                {/* Ek Bilgiler */}
                <div style={{
                    background: 'var(--card-bg)',
                    padding: '3rem',
                    borderRadius: '20px',
                    border: '1px solid rgba(46, 139, 87, 0.3)',
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
                    textAlign: 'center',
                }}>
                    <h3 style={{
                        fontFamily: 'var(--font-playfair)',
                        fontSize: '2rem',
                        color: 'var(--accent-neon)',
                        marginBottom: '1.5rem',
                    }}>
                        Neden NAAL MECLİS?
                    </h3>
                    <p style={{ color: 'var(--text-silver)', lineHeight: 1.8, fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto 2rem' }}>
                        NAAL MECLİS, gençlere gerçek bir meclis deneyimi sunarak liderlik, hitabet, müzakere ve eleştirel düşünme becerilerini geliştirmelerini sağlar. Katılımcılar, güncel konularda derinlemesine araştırma yaparak farklı bakış açılarını keşfeder ve demokratik süreçleri yakından tanıma fırsatı bulur.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                        <Link
                            href="/basvuru"
                            style={{
                                background: 'linear-gradient(135deg, #00ff88, #2E8B57)',
                                color: '#0a0a0a',
                                padding: '1rem 2rem',
                                borderRadius: '50px',
                                textDecoration: 'none',
                                fontWeight: 600,
                                fontSize: '1.1rem',
                            }}
                        >
                            Hemen Başvur
                        </Link>
                        <Link
                            href="/#komiteler"
                            style={{
                                border: '2px solid var(--accent-neon)',
                                color: 'var(--accent-neon)',
                                padding: '1rem 2rem',
                                borderRadius: '50px',
                                textDecoration: 'none',
                                fontWeight: 600,
                                fontSize: '1.1rem',
                            }}
                        >
                            Komiteleri İncele
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
