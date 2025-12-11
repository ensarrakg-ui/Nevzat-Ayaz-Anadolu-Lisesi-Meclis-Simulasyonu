'use client';

export default function AnnouncementBar() {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            background: 'linear-gradient(135deg, #1b5e20, #2e7d32)',
            color: '#fff',
            padding: '0.6rem 0',
            zIndex: 1001,
            overflow: 'hidden',
            fontSize: '0.9rem',
            fontWeight: 500,
        }}>
            <div style={{
                display: 'flex',
                whiteSpace: 'nowrap',
                animation: 'marquee 20s linear infinite',
            }}>
                {/* Döngü için iki kopya */}
                {[1, 2].map((i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                        <span style={{ marginRight: '120px' }}>📅 Etkinlik Tarihi: 24-25 Ocak 2026 | Nevzat Ayaz Anadolu Lisesi</span>
                        <span style={{ marginRight: '120px' }}>🏆 7 farklı komitede yerinizi alın!</span>
                        <span style={{ marginRight: '120px' }}>🎉 Başvurular açıldı! Son başvuru tarihi: ?</span>
                    </div>
                ))}
            </div>

            <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
        </div>
    );
}
