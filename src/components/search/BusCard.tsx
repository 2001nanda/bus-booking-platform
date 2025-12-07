import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Star, Wifi, Coffee, BatteryCharging } from 'lucide-react';
import styles from './BusCard.module.css';
import { formatCurrency } from '@/lib/utils';

// Mapping basic amenities to icons
const amenityIcons: Record<string, React.ReactNode> = {
    'Wifi': <Wifi size={14} />,
    'Water Bottle': <Coffee size={14} />,
    'Charging Point': <BatteryCharging size={14} />,
};

interface BusProps {
    bus: {
        id: number;
        operator: string;
        type: string;
        rating: number;
        ratingCount: number;
        departureTime: string;
        arrivalTime: string;
        duration: string;
        seatsAvailable: number;
        price: number;
        amenities: string[];
    }
}

export function BusCard({ bus }: BusProps) {
    return (
        <div className={styles.card}>
            <div className={styles.mainInfo}>
                <div className={styles.operatorInfo}>
                    <h3 className={styles.operatorName}>{bus.operator}</h3>
                    <p className={styles.busType}>{bus.type}</p>
                    <div className={styles.amenities}>
                        {bus.amenities.map(am => (
                            <span key={am} className={styles.amenity} title={am}>
                                {amenityIcons[am] || am}
                            </span>
                        ))}
                    </div>
                </div>

                <div className={styles.schedule}>
                    <div className={styles.timeBlock}>
                        <span className={styles.time}>{bus.departureTime}</span>
                        <span className={styles.location}>Departure</span>
                    </div>
                    <div className={styles.duration}>
                        <span className={styles.durationLine}></span>
                        <span>{bus.duration}</span>
                    </div>
                    <div className={styles.timeBlock}>
                        <span className={styles.time}>{bus.arrivalTime}</span>
                        <span className={styles.location}>Arrival</span>
                    </div>
                </div>

                <div className={styles.priceInfo}>
                    <div className={styles.price}>{formatCurrency(bus.price)}</div>
                    <div className={styles.rating}>
                        <Star size={12} fill="white" /> {bus.rating}
                    </div>
                    <div className={styles.ratingCount}>{bus.ratingCount} ratings</div>
                </div>
            </div>

            <div className={styles.actions}>
                <div className={styles.seats}>
                    {bus.seatsAvailable} Seats available
                </div>
                <Link href={`/book/${bus.id}`}>
                    <Button>VIEW SEATS</Button>
                </Link>
            </div>
        </div>
    );
}
