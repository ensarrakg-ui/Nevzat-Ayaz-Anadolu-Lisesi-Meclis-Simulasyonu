'use client';

import { useState } from 'react';
import Link from 'next/link';
import Countdown from '@/components/Countdown';

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);

  // Committee data - emojiler kaldırıldı
  const committees = [
    { id: 1, name: 'Adalet', href: '/komiteler/1' },
    { id: 2, name: 'Milli Eğitim', href: '/komiteler/2' },
    { id: 3, name: 'Dış İşleri', href: '/komiteler/3' },
    { id: 4, name: 'İç İşleri', href: '/komiteler/4' },
    { id: 5, name: 'Din İşleri', href: '/komiteler/5' },
    { id: 6, name: 'Hazine ve Maliye', href: '/komiteler/6' },
    { id: 7, name: 'Türk Dünyasında Siyaset Tarihi', href: '/komiteler/7' },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section id="anasayfa" className="hero">
        <div className="hero-content">
          <h1>NAAL MECLİS</h1>
          <h2>Geleceğin Vekilleri, Stratejinin Merkezinde.</h2>
          <p className="hero-info">24-25 Ocak 2026 | Nevzat Ayaz Anadolu Lisesi</p>

          <p style={{ color: 'var(--text-silver)', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: 500 }}>
            Etkinliğe Kalan Süre
          </p>

          <Countdown />

          <div className="cta-buttons">
            <Link href="/basvuru" className="btn btn-primary">Hemen Başvur</Link>
            <Link href="/hakkimizda" className="btn btn-secondary">Detaylı Bilgi</Link>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="istatistikler" style={{ padding: '4rem 5%', background: 'rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <div className="stat-item">
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--accent-neon)', fontFamily: 'var(--font-playfair)' }}>0</div>
            <div style={{ color: 'var(--text-silver)', letterSpacing: '1px' }}>KATILIMCI</div>
          </div>
          <div className="stat-item">
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--accent-neon)', fontFamily: 'var(--font-playfair)' }}>7</div>
            <div style={{ color: 'var(--text-silver)', letterSpacing: '1px' }}>KOMİTE</div>
          </div>
          <div className="stat-item">
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--accent-neon)', fontFamily: 'var(--font-playfair)' }}>0</div>
            <div style={{ color: 'var(--text-silver)', letterSpacing: '1px' }}>OKUL</div>
          </div>
          <div className="stat-item">
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--accent-neon)', fontFamily: 'var(--font-playfair)' }}>2</div>
            <div style={{ color: 'var(--text-silver)', letterSpacing: '1px' }}>GÜN</div>
          </div>
        </div>
      </section>



      {/* Gallery Section */}
      <section id="galeri">
        <h2 className="section-title">Galeri</h2>
        <div style={{ textAlign: 'center', padding: '3rem', background: 'rgba(255,255,255,0.02)', borderRadius: '15px', border: '1px dashed var(--text-silver)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📷</div>
          <p style={{ color: 'var(--text-silver)' }}>Henüz bir görsel yüklenmedi.</p>
        </div>
      </section>

      {/* Event Schedule Section */}
      <section id="takvim">
        <h2 className="section-title">Etkinlik Takvimi</h2>
        <div className="schedule-container">
          <div className="schedule-tabs">
            <button
              className={`schedule-tab ${activeTab === 0 ? 'active' : ''}`}
              onClick={() => setActiveTab(0)}
            >
              📅 24 Ocak 2026
            </button>
            <button
              className={`schedule-tab ${activeTab === 1 ? 'active' : ''}`}
              onClick={() => setActiveTab(1)}
            >
              📅 25 Ocak 2026
            </button>
          </div>

          <div className="schedule-slider">
            <div className="schedule-slides" style={{ transform: `translateX(-${activeTab * 100}%)` }}>
              {/* Day 1 */}
              <div className="schedule-slide">
                <div className="schedule-placeholder">
                  <div className="schedule-placeholder-icon">🗓️</div>
                  <div className="schedule-placeholder-text">
                    <strong>24 Ocak 2026</strong> etkinlik programı yakında açıklanacaktır.
                    <br /><br />
                    <span style={{ color: 'var(--accent-neon)' }}>Takipte kalın!</span>
                  </div>
                </div>
              </div>

              {/* Day 2 */}
              <div className="schedule-slide">
                <div className="schedule-placeholder">
                  <div className="schedule-placeholder-icon">🗓️</div>
                  <div className="schedule-placeholder-text">
                    <strong>25 Ocak 2026</strong> etkinlik programı yakında açıklanacaktır.
                    <br /><br />
                    <span style={{ color: 'var(--accent-neon)' }}>Takipte kalın!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Committees Section */}
      <section id="komiteler">
        <h2 className="section-title">Komiteler</h2>
        <div className="committees-grid">
          {committees.map((committee) => (
            <Link key={committee.id} href={committee.href} className="committee-card">
              <h3>{committee.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section id="ekip">
        <h2 className="section-title">Ekibimiz</h2>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--text-silver)', fontSize: '1.2rem' }}>Ekip kadrosu güncelleniyor...</p>
        </div>
      </section>

      {/* Social Media Section */}
      <section id="sosyal">
        <h2 className="section-title">Sosyal Medya</h2>
        <div className="instagram-feed" style={{ textAlign: 'center' }}>
          <div className="instagram-header" style={{ marginBottom: '2rem' }}>
            <a href="https://instagram.com/naalmeclis" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)', textDecoration: 'none', fontSize: '1.2rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              <span>@naalmeclis</span>
            </a>
          </div>

          <div className="instagram-grid">
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <a href="https://instagram.com/naalmeclis" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Instagram'da Takip Et
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section id="sponsorlar">
        <h2 className="section-title">Sponsorlar</h2>
        <div className="sponsors-content">
          <div className="sponsor-tier">
            <h3>🏆 Ana Sponsorlar</h3>
            <div className="sponsor-logos">
              <div className="sponsor-placeholder">Logo Alanı</div>
            </div>
          </div>
          <div className="sponsor-tier">
            <h3>🥇 Altın Sponsorlar</h3>
            <div className="sponsor-logos">
              <div className="sponsor-placeholder">Logo Alanı</div>
              <div className="sponsor-placeholder">Logo Alanı</div>
            </div>
          </div>
          <div className="sponsor-tier">
            <h3>🥈 Gümüş Sponsorlar</h3>
            <div className="sponsor-logos">
              <div className="sponsor-placeholder">Logo Alanı</div>
              <div className="sponsor-placeholder">Logo Alanı</div>
              <div className="sponsor-placeholder">Logo Alanı</div>
            </div>
          </div>
          <div className="sponsor-tier">
            <h3>🥉 Bronz Sponsorlar</h3>
            <div className="sponsor-logos">
              <div className="sponsor-placeholder">Logo Alanı</div>
              <div className="sponsor-placeholder">Logo Alanı</div>
              <div className="sponsor-placeholder">Logo Alanı</div>
              <div className="sponsor-placeholder">Logo Alanı</div>
            </div>
          </div>
        </div>
      </section>


      {/* Rules Section */}
      <section id="kurallar">
        <h2 className="section-title">Etkinlik Kuralları</h2>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--text-silver)', fontSize: '1.2rem' }}>Etkinlik kuralları güncelleniyor...</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="sss">
        <h2 className="section-title">Sıkça Sorulan Sorular</h2>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--text-silver)', fontSize: '1.2rem' }}>Sıkça sorulan sorular güncelleniyor...</p>
        </div>
      </section>

      {/* Transport (Ulaşım) Section */}
      <section id="ulasim">
        <h2 className="section-title">Ulaşım</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
          {/* Metro */}
          <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '10px', borderLeft: '4px solid #E53935' }}>
            <h4 style={{ color: '#E53935', marginBottom: '0.8rem' }}>Metro</h4>
            <p style={{ color: 'var(--text-light)', fontWeight: 600, marginBottom: '0.5rem' }}>M5 Hattı - Çarşı Durağı</p>
            <p style={{ color: 'var(--text-silver)', fontSize: '0.9rem', lineHeight: 1.6 }}>Metrobüs hattının Altunizade durağından ve M8 metro hattının Dudullu durağından M5 metro hattına aktırma yapılabilmektedir.</p>
          </div>

          {/* Otobüs - Çarşı */}
          <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '10px', borderLeft: '4px solid #43A047' }}>
            <h4 style={{ color: '#43A047', marginBottom: '0.8rem' }}>Ümraniye Çarşı Metro Durağı</h4>
            <p style={{ color: 'var(--text-silver)', fontSize: '0.95rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {[
                { name: '11P', url: 'https://www.iett.istanbul/RouteDetail?hkod=11P' },
                { name: '131T', url: 'https://www.iett.istanbul/RouteDetail?hkod=131T' },
                { name: '131YS', url: 'https://www.iett.istanbul/RouteDetail?hkod=131YS' },
                { name: '320', url: 'https://www.iett.istanbul/RouteDetail?hkod=320' },
                { name: '522', url: 'https://www.iett.istanbul/RouteDetail?hkod=522' },
                { name: '14YE', url: 'https://www.iett.istanbul/RouteDetail?hkod=14YE' },
                { name: '139A', url: 'https://www.iett.istanbul/RouteDetail?hkod=139A' },
                { name: '11ÜS', url: 'https://www.iett.istanbul/RouteDetail?hkod=11US' }
              ].map(bus => (
                <a
                  key={bus.name}
                  href={bus.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: 'rgba(67, 160, 71, 0.2)', padding: '0.2rem 0.5rem', borderRadius: '5px', fontWeight: 500, color: 'inherit', textDecoration: 'none', transition: 'all 0.3s' }}
                  className="hover:bg-green-700 hover:text-white"
                >
                  {bus.name}
                </a>
              ))}
            </p>
          </div>

          {/* Otobüs - Telekom */}
          <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '10px', borderLeft: '4px solid #1E88E5' }}>
            <h4 style={{ color: '#1E88E5', marginBottom: '0.8rem' }}>Ümraniye Telekom Durağı</h4>
            <p style={{ color: 'var(--text-silver)', fontSize: '0.95rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {[
                { name: '11D', url: 'https://www.iett.istanbul/RouteDetail?hkod=11D' },
                { name: '11H', url: 'https://www.iett.istanbul/RouteDetail?hkod=11H' },
                { name: '14DK', url: 'https://www.iett.istanbul/RouteDetail?hkod=14DK' },
                { name: '15TY', url: 'https://www.iett.istanbul/RouteDetail?hkod=15TY' }
              ].map(bus => (
                <a
                  key={bus.name}
                  href={bus.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: 'rgba(30, 136, 229, 0.2)', padding: '0.2rem 0.5rem', borderRadius: '5px', fontWeight: 500, color: 'inherit', textDecoration: 'none', transition: 'all 0.3s' }}
                >
                  {bus.name}
                </a>
              ))}
            </p>
          </div>

          {/* Otobüs - Devlet Hastanesi */}
          <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '10px', borderLeft: '4px solid #FB8C00' }}>
            <h4 style={{ color: '#FB8C00', marginBottom: '0.8rem' }}>Ümraniye Devlet Hastanesi Durağı</h4>
            <p style={{ color: 'var(--text-silver)', fontSize: '0.95rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {[
                { name: '10', url: 'https://www.iett.istanbul/RouteDetail?hkod=10' },
                { name: '10G', url: 'https://www.iett.istanbul/RouteDetail?hkod=10G' },
                { name: '11K', url: 'https://www.iett.istanbul/RouteDetail?hkod=11K' },
                { name: '11ÇB', url: 'https://www.iett.istanbul/RouteDetail?hkod=11CB' },
                { name: '13H', url: 'https://www.iett.istanbul/RouteDetail?hkod=13H' },
                { name: '14K', url: 'https://www.iett.istanbul/RouteDetail?hkod=14K' },
                { name: '20', url: 'https://www.iett.istanbul/RouteDetail?hkod=20' },
                { name: '20K', url: 'https://www.iett.istanbul/RouteDetail?hkod=20K' }
              ].map(bus => (
                <a
                  key={bus.name}
                  href={bus.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: 'rgba(251, 140, 0, 0.2)', padding: '0.2rem 0.5rem', borderRadius: '5px', fontWeight: 500, color: 'inherit', textDecoration: 'none', transition: 'all 0.3s' }}
                >
                  {bus.name}
                </a>
              ))}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
