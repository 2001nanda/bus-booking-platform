import { Ticket } from '@/components/booking/Ticket';
import { Suspense } from 'react';

function ConfirmationContent({ searchParams }: { searchParams: { [key: string]: string } }) {
    // In Next.js 14, searchParams are passed as props to page, but for client usage inside Suspense boundary 
    // we might want to use useSearchParams hook or just pass props down if it's a server component.
    // This is a server component, so searchParams are available directly.

    return (
        <main className="container" style={{ padding: '4rem 1rem' }}>
            <Ticket details={{
                busId: searchParams.busId,
                seats: searchParams.seats,
                amount: searchParams.amount,
                name: searchParams.name
            }} />
        </main>
    );
}

export default function ConfirmationPage({
    searchParams,
}: {
    searchParams: { [key: string]: string };
}) {
    return (
        <Suspense fallback={<div>Loading ticket...</div>}>
            <ConfirmationContent searchParams={searchParams} />
        </Suspense>
    );
}
