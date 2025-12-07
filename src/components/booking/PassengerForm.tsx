"use client";

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import styles from './PassengerForm.module.css';

export function PassengerForm({ busId }: { busId: string }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const seats = searchParams.get('seats')?.split(',') || [];
    const totalAmount = searchParams.get('total') || '0';

    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'male',
        email: '',
        phone: '',
        insurance: false
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In real app, submit to API
        // Redirect to confirmation
        router.push(`/confirmation?busId=${busId}&seats=${seats.join(',')}&amount=${totalAmount}&name=${formData.name}`);
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <h2 className={styles.title}>Passenger Details</h2>

            <div className={styles.seatSummary}>
                <span className={styles.seatLabel}>Selected Seats:</span>
                <span className={styles.seatValue}>{seats.join(', ')}</span>
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Full Name</label>
                <input
                    type="text"
                    className={styles.input}
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                />
            </div>

            <div className={styles.row}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Age</label>
                    <input
                        type="number"
                        className={styles.input}
                        required
                        value={formData.age}
                        onChange={e => setFormData({ ...formData, age: e.target.value })}
                        placeholder="Age"
                        min="5"
                        max="100"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Gender</label>
                    <select
                        className={styles.select}
                        value={formData.gender}
                        onChange={e => setFormData({ ...formData, gender: e.target.value })}
                    >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>
            </div>

            <div className={styles.title} style={{ marginTop: '2rem' }}>Contact Information</div>
            <p className={styles.subtitle}>Your ticket will be sent to these details</p>

            <div className={styles.formGroup}>
                <label className={styles.label}>Email ID</label>
                <input
                    type="email"
                    className={styles.input}
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                />
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Phone Number</label>
                <input
                    type="tel"
                    className={styles.input}
                    required
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter 10 digit number"
                    pattern="[0-9]{10}"
                />
            </div>

            <div className={styles.addon}>
                <input
                    type="checkbox"
                    id="insurance"
                    checked={formData.insurance}
                    onChange={e => setFormData({ ...formData, insurance: e.target.checked })}
                />
                <label htmlFor="insurance" style={{ cursor: 'pointer' }}>
                    <div style={{ fontWeight: 600 }}>Secure your trip with Travel Insurance</div>
                    <div style={{ fontSize: '0.75rem', color: '#666' }}>Get coverage for accident, baggage loss, and more for just Rs 15 per person.</div>
                </label>
            </div>

            <div className={styles.footer}>
                <div className={styles.finalTotal}>
                    Total Amount: Rs {parseInt(totalAmount) + (formData.insurance ? 15 * seats.length : 0)}
                </div>
                <Button type="submit" size="lg" className={styles.payBtn}>PROCEED TO PAY</Button>
            </div>
        </form>
    );
}
