import Link from 'next/link';

export default function Footer() {
    return (
        <footer id="iletisim">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>İletişim</h3>
                    <p>📍 İnkılap, Yelkenciler Sk. No:1</p>
                    <p>34768 Ümraniye/İstanbul</p>
                    <div style={{ marginTop: '1rem', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(46, 139, 87, 0.3)' }}>
                        <iframe
                            width="100%"
                            height="150"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            src="https://maps.google.com/maps?q=%C4%B0nk%C4%B1lap%2C%20Yelkenciler%20Sk%20no%3A1%2C%2034768%20%C3%9Cmraniye%2F%C4%B0stanbul&t=&z=15&ie=UTF8&iwloc=&output=embed"
                        ></iframe>
                    </div>
                    <div style={{ marginTop: '1rem' }}>
                        <p style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span>📧</span>
                            <a href="mailto:meclis@naal.org.tr">meclis@naal.org.tr</a>
                        </p>
                        <p style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <a href="https://instagram.com/naalmeclis" target="_blank" rel="noopener noreferrer">@naalmeclis</a>
                            </span>
                        </p>
                    </div>
                </div>
                <div className="footer-section">
                    <h3>Genel Koordinatörler</h3>
                    <p>Ezgi BALCI</p>
                    <p>Abdulsamet ZUREL</p>
                </div>
                <div className="footer-section">
                    <h3>Hızlı Linkler</h3>
                    <Link href="/#anasayfa">Ana Sayfa</Link>
                    <Link href="/#hakkimizda">Hakkımızda</Link>
                    <Link href="/#komiteler">Komiteler</Link>
                    <Link href="/#basvuru">Başvuru</Link>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    ©️ 2026 NAAL Meclis. Tüm hakları saklıdır. |{' '}
                    <a
                        href="mailto:meclis@naal.org.tr?subject=Web Sitedi Hata Bildirimi"
                        style={{ color: 'var(--text-silver)', textDecoration: 'underline', marginLeft: '5px' }}
                    >
                        Hata Bildir
                    </a>
                </p>
            </div>
        </footer>
    );
}
