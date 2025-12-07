import { PassengerForm } from '@/components/booking/PassengerForm';
import { Suspense } from 'react';

export default function PassengerDetailsPage({ params }: { params: { busId: string } }) {
    return (
        <main className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Passenger Information</h1>
            </div>

            <Suspense fallback={<div>Loading form...</div>}>
                <PassengerForm busId={params.busId} />
            </Suspense>
        </main>
    );
}
