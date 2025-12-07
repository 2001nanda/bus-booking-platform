"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { X, Phone, Mail, ArrowRight } from 'lucide-react';
import styles from './LoginModal.module.css';
import { useRouter } from 'next/navigation';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
    const router = useRouter();
    const [step, setStep] = useState<'phone' | 'otp'>('phone');
    const [identifier, setIdentifier] = useState('');
    const [otp, setOtp] = useState('');

    if (!isOpen) return null;

    const handleSendOtp = (e: React.FormEvent) => {
        e.preventDefault();
        if (identifier.length >= 10) {
            setStep('otp');
        }
    };

    const handleVerifyOtp = (e: React.FormEvent) => {
        e.preventDefault();
        if (otp.length === 6) {
            // Mock login success
            onClose();
            router.push('/dashboard/user');
        }
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>
                    <X size={24} />
                </button>

                <div className={styles.banner}>
                    <div className={styles.logo}>BusBooking</div>
                    <p className={styles.tagline}>Your Trip, Your Way</p>
                </div>

                <div className={styles.content}>
                    {step === 'phone' ? (
                        <form onSubmit={handleSendOtp}>
                            <h2 className={styles.title}>Login / Sign Up</h2>

                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Phone Number / Email</label>
                                <div className={styles.inputWrapper}>
                                    {/* <Phone size={20} className={styles.icon} /> */}
                                    <span className={styles.prefix}>+91</span>
                                    <input
                                        type="text"
                                        className={styles.input}
                                        placeholder="Enter mobile number"
                                        value={identifier}
                                        onChange={e => setIdentifier(e.target.value)}
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <Button type="submit" className={styles.submitBtn} disabled={identifier.length < 10}>
                                GENERATE OTP
                            </Button>

                            <div className={styles.divider}>OR</div>

                            <Button variant="outline" type="button" className={styles.socialBtn}>
                                <Mail size={18} /> Continue with Email
                            </Button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOtp}>
                            <h2 className={styles.title}>Verify OTP</h2>
                            <p className={styles.subtitle}>Enter the OTP sent to +91 {identifier}</p>

                            <div className={styles.inputGroup}>
                                <input
                                    type="text"
                                    className={styles.otpInput}
                                    placeholder="------"
                                    maxLength={6}
                                    value={otp}
                                    onChange={e => setOtp(e.target.value)}
                                    autoFocus
                                    style={{ letterSpacing: '0.5rem', textAlign: 'center' }}
                                />
                            </div>

                            <Button type="submit" className={styles.submitBtn} disabled={otp.length < 6}>
                                VERIFY OTP
                            </Button>

                            <button type="button" className={styles.resendBtn} onClick={() => setStep('phone')}>
                                Change Number
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
