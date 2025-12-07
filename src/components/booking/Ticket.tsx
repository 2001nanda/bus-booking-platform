import { Button } from '@/components/ui/Button';
import { Download, Share2, CheckCircle } from 'lucide-react';
import styles from './Ticket.module.css';

interface TicketProps {
    details: {
        busId: string;
        seats: string;
        amount: string;
        name: string;
    };
}

export function Ticket({ details }: TicketProps) {
    return (
        <div className={styles.ticket}>
            <div className={styles.header}>
                <CheckCircle size={48} className={styles.successIcon} />
                <h2 className={styles.title}>Booking Confirmed!</h2>
                <p className={styles.pnr}>PNR: {Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
            </div>

            <div className={styles.content}>
                <div className={styles.row}>
                    <span className={styles.label}>Passenger Name</span>
                    <span className={styles.value}>{details.name}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Seat Number(s)</span>
                    <span className={styles.value}>{details.seats}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Total Amount</span>
                    <span className={styles.value}>Rs {details.amount}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Bus ID</span>
                    <span className={styles.value}>{details.busId}</span>
                </div>
            </div>

            <div className={styles.qrSection}>
                {/* Mock QR Code */}
                <div className={styles.qrPlaceholder}>
                    QR CODE
                </div>
                <p className={styles.qrText}>Show this QR code at boarding</p>
            </div>

            <div className={styles.actions}>
                <Button variant="outline" className={styles.downloadBtn}>
                    <Download size={18} style={{ marginRight: '0.5rem' }} /> Download PDF
                </Button>
                <Button variant="outline" className={styles.shareBtn}>
                    <Share2 size={18} style={{ marginRight: '0.5rem' }} /> Share
                </Button>
            </div>
        </div>
    );
}
