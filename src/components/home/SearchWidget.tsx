"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { MapPin, Calendar as CalendarIcon, ArrowRightLeft } from 'lucide-react';
import { Calendar } from '@/components/ui/Calendar';
import styles from './SearchWidget.module.css';
import { CITIES } from '@/lib/mockData';

export function SearchWidget() {
    const router = useRouter();
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');
    const [showCalendar, setShowCalendar] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (from && to && date) {
            router.push(`/search?from=${from}&to=${to}&date=${date}`);
        }
    };

    const handleSwitch = () => {
        setFrom(to);
        setTo(from);
    };

    const handleDateSelect = (d: Date) => {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        setDate(`${year}-${month}-${day}`);
        setShowCalendar(false);
    };

    const formatDateDisplay = (dateStr: string) => {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
    };

    return (
        <form className={styles.widget} onSubmit={handleSearch}>
            <div className={styles.inputGroup}>
                <MapPin className={styles.icon} />
                <div className={styles.inputWrapper}>
                    <label className={styles.label}>From</label>
                    <input
                        type="text"
                        placeholder="Enter city"
                        className={styles.input}
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                        list="cities"
                        required
                    />
                </div>
                <button type="button" className={styles.switchBtn} onClick={handleSwitch}>
                    <ArrowRightLeft size={20} />
                </button>
            </div>

            <div className={styles.inputGroup}>
                <MapPin className={styles.icon} />
                <div className={styles.inputWrapper}>
                    <label className={styles.label}>To</label>
                    <input
                        type="text"
                        placeholder="Enter city"
                        className={styles.input}
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                        list="cities"
                        required
                    />
                </div>
            </div>

            <div className={styles.inputGroup}>
                <CalendarIcon className={styles.icon} />
                <div className={styles.inputWrapper} style={{ position: 'relative' }}>
                    <label className={styles.label}>Date</label>
                    <input
                        type="text"
                        className={styles.input}
                        value={formatDateDisplay(date)}
                        readOnly
                        onClick={() => setShowCalendar(!showCalendar)}
                        placeholder="dd-MMM-yyyy"
                        required
                    />
                    {showCalendar && (
                        <Calendar
                            onSelect={handleDateSelect}
                            onClose={() => setShowCalendar(false)}
                            selectedDate={date ? new Date(date) : undefined}
                        />
                    )}
                </div>
            </div>

            <Button type="submit" size="lg" className={styles.searchBtn}>
                SEARCH BUSES
            </Button>

            <datalist id="cities">
                {CITIES.map(city => <option key={city} value={city} />)}
            </datalist>
        </form>
    );
}
