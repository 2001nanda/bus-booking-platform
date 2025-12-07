"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import styles from './SeatMap.module.css';
import { formatCurrency } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface Seat {
    id: string;
    number: string;
    status: 'available' | 'booked' | 'ladies';
    price: number;
    type: 'seater' | 'sleeper';
}

// Mock layout for a 2+1 Sleeper Bus
const LOWER_DECK: Seat[] = Array.from({ length: 15 }).map((_, i) => ({
    id: `L${i + 1}`,
    number: `L${i + 1}`,
    status: Math.random() > 0.7 ? 'booked' : 'available',
    price: 850,
    type: 'sleeper'
}));

const UPPER_DECK: Seat[] = Array.from({ length: 15 }).map((_, i) => ({
    id: `U${i + 1}`,
    number: `U${i + 1}`,
    status: Math.random() > 0.8 ? 'booked' : 'available', // More availability on upper
    price: 950,
    type: 'sleeper'
}));

export function SeatMap({ busId }: { busId: string }) {
    const router = useRouter();
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

    const toggleSeat = (seatId: string) => {
        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(prev => prev.filter(id => id !== seatId));
        } else {
            if (selectedSeats.length >= 6) {
                alert("You can only select up to 6 seats");
                return;
            }
            setSelectedSeats(prev => [...prev, seatId]);
        }
    };

    const getSeatStatus = (seat: Seat) => {
        if (seat.status === 'booked') return 'booked';
        if (selectedSeats.includes(seat.id)) return 'selected';
        return 'available';
    };

    const totalPrice = selectedSeats.reduce((sum, seatId) => {
        const seat = [...LOWER_DECK, ...UPPER_DECK].find(s => s.id === seatId);
        return sum + (seat?.price || 0);
    }, 0);

    const handleProceed = () => {
        if (selectedSeats.length === 0) return;
        // In a real app, we'd persist selection state via Context or URL params
        // For this mock, we'll just pass params or similiar
        router.push(`/book/${busId}/details?seats=${selectedSeats.join(',')}&total=${totalPrice}`);
    };

    return (
        <div className={styles.container}>
            <div className={styles.layout}>
                <div className={styles.deck}>
                    <h3 className={styles.deckTitle}>Lower Deck</h3>
                    <div className={styles.grid}>
                        {LOWER_DECK.map(seat => (
                            <button
                                key={seat.id}
                                className={`${styles.seat} ${styles[getSeatStatus(seat)]} ${styles[seat.type]}`}
                                disabled={seat.status === 'booked'}
                                onClick={() => toggleSeat(seat.id)}
                                title={`Seat ${seat.number} - ${formatCurrency(seat.price)}`}
                            >
                                {seat.number}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.deck}>
                    <h3 className={styles.deckTitle}>Upper Deck</h3>
                    <div className={styles.grid}>
                        {UPPER_DECK.map(seat => (
                            <button
                                key={seat.id}
                                className={`${styles.seat} ${styles[getSeatStatus(seat)]} ${styles[seat.type]}`}
                                disabled={seat.status === 'booked'}
                                onClick={() => toggleSeat(seat.id)}
                                title={`Seat ${seat.number} - ${formatCurrency(seat.price)}`}
                            >
                                {seat.number}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className={styles.legend}>
                <div className={styles.legendItem}><div className={`${styles.seat} ${styles.available} ${styles.legendSeat}`}></div> Available</div>
                <div className={styles.legendItem}><div className={`${styles.seat} ${styles.booked} ${styles.legendSeat}`}></div> Booked</div>
                <div className={styles.legendItem}><div className={`${styles.seat} ${styles.selected} ${styles.legendSeat}`}></div> Selected</div>
            </div>

            <div className={styles.summary}>
                <div className={styles.selectionInfo}>
                    <span className={styles.label}>Selected Seats:</span>
                    <span className={styles.value}>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</span>
                </div>
                <div className={styles.priceInfo}>
                    <span className={styles.label}>Total Amount:</span>
                    <span className={styles.value}>{formatCurrency(totalPrice)}</span>
                </div>
                <Button
                    disabled={selectedSeats.length === 0}
                    onClick={handleProceed}
                    className={styles.proceedBtn}
                >
                    PROCEED TO BOOK
                </Button>
            </div>
        </div>
    );
}
