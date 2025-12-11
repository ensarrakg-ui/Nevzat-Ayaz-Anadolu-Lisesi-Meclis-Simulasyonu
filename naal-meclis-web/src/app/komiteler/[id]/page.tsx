import Link from 'next/link';
import { notFound } from 'next/navigation';
import { committees } from '@/data/committees';

export function generateStaticParams() {
    return committees.map((committee) => ({
        id: committee.slug,
    }));
}

export default async function CommitteePage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const committee = committees.find((c) => c.slug === id);

    if (!committee) {
        notFound();
    }

    return (
        <main style={{ minHeight: '100vh', paddingTop: '80px' }}>
            <Link href="/#komiteler" className="back-link">
                ← Komitelere Dön
            </Link>

            <div className="hero" style={{ minHeight: '60vh', paddingBottom: '2rem', flexDirection: 'column' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
                    {committee.name}
                </h1>
                <p className="hero-info" style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--text-silver)' }}>
                    {committee.subtitle}
                </p>
            </div>

            <div className="container" style={{ maxWidth: '1000px', marginBottom: '4rem' }}>
                <section style={{ background: 'var(--card-bg)', borderRadius: '15px', padding: '2rem', marginBottom: '2rem', border: '1px solid rgba(46, 139, 87, 0.2)' }}>
                    <h2 style={{ fontFamily: 'var(--font-playfair)', color: 'var(--accent-neon)', fontSize: '1.8rem', marginBottom: '1rem' }}>
                        Komite Hakkında
                    </h2>
                    <p style={{ color: 'var(--text-silver)', lineHeight: '1.8' }}>
                        {committee.description}
                    </p>
                    {committee.specialNote && (
                        <div className="special-note">
                            <h3>{committee.specialNote.title}</h3>
                            <p>{committee.specialNote.text}</p>
                        </div>
                    )}
                </section>

                <section style={{ background: 'var(--card-bg)', borderRadius: '15px', padding: '2rem', marginBottom: '2rem', border: '1px solid rgba(46, 139, 87, 0.2)' }}>
                    <h2 style={{ fontFamily: 'var(--font-playfair)', color: 'var(--accent-neon)', fontSize: '1.8rem', marginBottom: '1rem' }}>
                        Tartışılacak Konular
                    </h2>
                    <ul style={{ listStyle: 'none', marginTop: '1rem' }}>
                        {committee.topics.map((topic, index) => (
                            <li key={index} style={{ padding: '0.5rem 0', color: 'var(--text-silver)' }}>
                                {topic}
                            </li>
                        ))}
                    </ul>
                </section>

                <section style={{ background: 'var(--card-bg)', borderRadius: '15px', padding: '2rem', marginBottom: '2rem', border: '1px solid rgba(46, 139, 87, 0.2)' }}>
                    <h2 style={{ fontFamily: 'var(--font-playfair)', color: 'var(--accent-neon)', fontSize: '1.8rem', marginBottom: '1rem' }}>
                        Komite Bilgileri
                    </h2>
                    <div className="info-grid">
                        <div className="info-card">
                            <h4>{committee.stats.delegates}</h4>
                            <p>Delege Kontenjanı</p>
                        </div>
                        <div className="info-card">
                            <h4>{committee.stats.language}</h4>
                            <p>Çalışma Dili</p>
                        </div>
                        <div className="info-card">
                            <h4>{committee.stats.difficulty}</h4>
                            <p>Zorluk Seviyesi</p>
                        </div>
                    </div>
                </section>

                <div style={{ textAlign: 'center' }}>
                    <Link href="/basvuru" className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
                        Şimdi Başvur
                    </Link>
                </div>
            </div>
        </main>
    );
}
