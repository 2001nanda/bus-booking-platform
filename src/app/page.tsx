import { Hero } from '@/components/home/Hero';
import { OFFERS, POPULAR_ROUTES } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image'; // Next.js Image optimization (warn: requires config for remote images, setting up later)
// Wait, I used a remote image in CSS for Hero, but here for offers maybe I'll use placeholders or just divs.
// I'll stick to simple divs/CSS for now to avoid domain config issues with next/image for external urls unless I configure it.
// Actually, `mockData` has 'image' property. I will use a simple colored card for now.

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Offers Section */}
      <section className="container" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '2rem', textAlign: 'center' }}>
          Trending Offers
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {OFFERS.map(offer => (
            <div key={offer.id} style={{
              padding: '1.5rem',
              borderRadius: '1rem',
              border: '1px solid #eee',
              background: `linear-gradient(135deg, ${offer.bg}33 0%, #fff 100%)`,
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              {/* <div style={{ width: 60, height: 60, background: 'rgba(0,0,0,0.05)', borderRadius: '50%' }} /> */}
              <div>
                <span style={{
                  background: 'rgba(0,0,0,0.05)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }}>{offer.code}</span>
                <p style={{ fontWeight: 600, marginTop: '0.5rem', marginBottom: '0.25rem' }}>{offer.description}</p>
                <p style={{ fontSize: '0.875rem', color: '#666' }}>Valid till {offer.validTill}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Routes Section */}
      <section style={{ background: '#fff', padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Popular Routes</h2>
            <a href="#" style={{ color: 'var(--primary)', fontWeight: 600 }}>View All</a>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {POPULAR_ROUTES.map((route, idx) => (
              <div key={idx} style={{
                padding: '1.5rem',
                borderRadius: '0.5rem',
                border: '1px solid var(--border)',
                transition: 'all 0.2s',
                cursor: 'pointer'
              }} className="route-card">
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>{route.from} to {route.to}</h3>
                <p style={{ color: '#666', fontSize: '0.875rem' }}>From {formatCurrency(route.fare)}</p>
                <div style={{ marginTop: '1rem', color: 'var(--primary)', fontWeight: 500, fontSize: '0.875rem' }}>
                  Book Now &rarr;
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Download / Promo */}
      <section className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Enjoy the App!</h2>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Get the world's number 1 bus booking app for specialized offers and tracking.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <div style={{ width: 140, height: 42, background: '#000', borderRadius: 8, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>App Store</div>
          <div style={{ width: 140, height: 42, background: '#000', borderRadius: 8, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Google Play</div>
        </div>
      </section>
    </main>
  );
}
