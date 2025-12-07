import { SeatMap } from '@/components/booking/SeatMap';
import { BUSES } from '@/lib/mockData';
import { notFound } from 'next/navigation';

export default function BookingPage({ params }: { params: { busId: string } }) {
    // Mock fetching bus details
    const bus = BUSES.find(b => b.id.toString() === params.busId);

    if (!bus) {
        // In real app we might handle this better, but for mock data 404 is fine
        // However params.busId is generated at build time? No, dynamic.
        // If not found, we can fallback or show error.
        // notFound(); 
    }

    return (
        <main className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Select Seats</h1>
                <p style={{ color: '#666' }}>
                    {bus ? `${bus.operator} - ${bus.type}` : 'Bus Details'}
                </p>
            </div>

            <SeatMap busId={params.busId} />
        </main>
    );
}
