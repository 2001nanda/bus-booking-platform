import styles from './FilterSidebar.module.css';

export function FilterSidebar() {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.section}>
                <h3 className={styles.title}>Filters</h3>
                <div className={styles.filterGroup}>
                    <h4 className={styles.groupTitle}>Bus Type</h4>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> AC
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Non-AC
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Sleeper
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Seater
                    </label>
                </div>

                <div className={styles.filterGroup}>
                    <h4 className={styles.groupTitle}>Departure Time</h4>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Before 6 AM
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> 6 AM to 12 PM
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> 12 PM to 6 PM
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> After 6 PM
                    </label>
                </div>

                <div className={styles.filterGroup}>
                    <h4 className={styles.groupTitle}>Price Range</h4>
                    {/* Simple range slider or check boxes for now */}
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Below 500
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> 500 - 1000
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Above 1000
                    </label>
                </div>
            </div>
        </aside>
    );
}
