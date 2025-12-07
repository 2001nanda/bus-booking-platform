import Link from 'next/link';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import styles from './Footer.module.css';

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.grid}>
                    <div className={styles.column}>
                        <h3 className={styles.title}>Company</h3>
                        <ul className={styles.list}>
                            <li><Link href="#">About Us</Link></li>
                            <li><Link href="#">Careers</Link></li>
                            <li><Link href="#">Contact</Link></li>
                            <li><Link href="#">Terms & Conditions</Link></li>
                            <li><Link href="#">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h3 className={styles.title}>Information</h3>
                        <ul className={styles.list}>
                            <li><Link href="#">FAQ</Link></li>
                            <li><Link href="#">Offers</Link></li>
                            <li><Link href="#">Cancellation</Link></li>
                            <li><Link href="#">Blog</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h3 className={styles.title}>Popular Routes</h3>
                        <ul className={styles.list}>
                            <li><Link href="#">Mumbai to Pune</Link></li>
                            <li><Link href="#">Bangalore to Mysore</Link></li>
                            <li><Link href="#">Delhi to Manali</Link></li>
                            <li><Link href="#">Chennai to Madurai</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h3 className={styles.title}>Follow Us</h3>
                        <div className={styles.socials}>
                            <Link href="#" className={styles.socialLink}><Facebook size={20} /></Link>
                            <Link href="#" className={styles.socialLink}><Twitter size={20} /></Link>
                            <Link href="#" className={styles.socialLink}><Instagram size={20} /></Link>
                        </div>
                        <p className={styles.copyright}>
                            &copy; {new Date().getFullYear()} BusBooking. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
