import { SearchWidget } from './SearchWidget';
import styles from './Hero.module.css';

export function Hero() {
    return (
        <div className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={`container ${styles.container}`}>
                <h1 className={styles.title}>India's No. 1 Online Bus Ticket Booking Site</h1>
                <p className={styles.subtitle}>
                    Book bus tickets online for over 1000 bus operators and 1 Lakh+ routes.
                </p>
                <SearchWidget />
            </div>
        </div>
    );
}
