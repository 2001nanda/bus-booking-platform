import { FilterSidebar } from '@/components/search/FilterSidebar';
import { BusCard } from '@/components/search/BusCard';
import { SearchWidget } from '@/components/home/SearchWidget';
import { BUSES } from '@/lib/mockData';

export default function SearchPage({
    searchParams,
}: {
    searchParams: { from: string; to: string; date: string };
}) {
    const { from, to, date } = searchParams;

    return (
        <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: '4rem' }}>
            {/* Search Header */}
            <div style={{ background: 'var(--secondary)', padding: '2rem 1rem', color: 'white' }}>
                <div className="container">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                            {from || 'Mumbai'} to {to || 'Pune'}
                        </h1>
                        <span style={{ background: 'rgba(255,255,255,0.2)', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.875rem' }}>
                            {date || 'Tomorrow'}
                        </span>
                    </div>
                    {/* We can modify SearchWidget to be more compact or just hide it here */}
                    {/* <SearchWidget />  -- Might be too big, let's keep it simple for now */}
                </div>
            </div>

            <div className="container" style={{ marginTop: '2rem', display: 'flex', gap: '2rem' }}>
                <div style={{ width: '280px', flexShrink: 0, display: 'none', flexDirection: 'column', gap: '1rem' }} className="desktop-filters">
                    <FilterSidebar />
                </div>

                {/* Mobile toggle for filters could go here */}

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{BUSES.length} Buses found</h2>
                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>
                            <span>Sort By:</span>
                            <button>Price</button>
                            <button>Rating</button>
                            <button>Duration</button>
                        </div>
                    </div>

                    {BUSES.map(bus => (
                        <BusCard key={bus.id} bus={bus} />
                    ))}
                </div>
            </div>

            <style>{`
        @media (min-width: 1024px) {
          .desktop-filters {
            display: flex !important;
          }
        }
      `}</style>
        </main>
    );
}
