"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { User, Phone, Globe, Menu } from 'lucide-react';
import styles from './Header.module.css';
import { LoginModal } from '@/components/auth/LoginModal';

export function Header() {
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    return (
        <>
            <header className={styles.header}>
                <div className={`container ${styles.container}`}>
                    <div className={styles.left}>
                        <Link href="/" className={styles.logo}>
                            MyIconicTrip
                        </Link>
                        <nav className={styles.nav}>
                            <Link href="/search" className={styles.navLink}>Bus Tickets</Link>
                            <Link href="#" className={styles.navLink}>Offers</Link>
                            <Link href="#" className={styles.navLink}>Help</Link>
                        </nav>
                    </div>

                    <div className={styles.right}>
                        <div className={styles.actions}>
                            <Button variant="ghost" size="sm" className={styles.actionBtn}>
                                <Globe size={18} className={styles.icon} /> English
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                className={styles.actionBtn}
                                onClick={() => setIsLoginOpen(true)}
                            >
                                <User size={18} className={styles.icon} /> Login / Sign Up
                            </Button>
                        </div>
                        <button className={styles.mobileMenu}>
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </header>

            <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </>
    );
}
