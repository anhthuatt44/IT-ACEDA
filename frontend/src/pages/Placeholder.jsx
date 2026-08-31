import Navbar from '../components/Navbar';

const Placeholder = ({ title }) => {
    return (
        <div className="home-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bc-bg-soft)' }}>
                <div style={{ textAlign: 'center', padding: 'var(--bc-s-6)', backgroundColor: 'var(--bc-bg)', borderRadius: 'var(--bc-r-4)', boxShadow: 'var(--bc-shadow-1)', border: '1px solid var(--bc-ink-100)', maxWidth: '400px' }}>
                    <div style={{ fontSize: '48px', marginBottom: 'var(--bc-s-3)' }}>🚧</div>
                    <h2 style={{ fontSize: 'var(--bc-text-xl)', color: 'var(--bc-ink-900)', marginBottom: 'var(--bc-s-2)', fontWeight: 800 }}>Tính năng {title}</h2>
                    <p style={{ color: 'var(--bc-ink-500)', fontSize: 'var(--bc-text-sm)' }}>Tính năng này đang trong quá trình phát triển và sẽ sớm được ra mắt. Vui lòng quay lại sau!</p>
                </div>
            </main>
        </div>
    );
};

export default Placeholder;
