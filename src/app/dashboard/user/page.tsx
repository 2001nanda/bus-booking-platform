export default function UserDashboard() {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h1>User Dashboard</h1>
            <p>Manage your bookings, wallet and profile here.</p>
            <div style={{ marginTop: '2rem', padding: '2rem', background: '#f9f9f9', borderRadius: '8px' }}>
                <h3>My Bookings</h3>
                <p>No active bookings.</p>
            </div>
        </div>
    );
}
