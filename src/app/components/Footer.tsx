export default function Footer() {
    return (
        <footer style={{
            background: 'var(--bg-secondary)',
            borderTop: '1px solid var(--border)',
            padding: '4rem 0 2rem',
            marginTop: 'auto'
        }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>Story Teller</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                            A community for writers and readers to explore worlds of fiction, non-fiction, and everything in between.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Explore</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <a href="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Trending Stories</a>
                            <a href="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>New Arrivals</a>
                            <a href="/dashboard" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Authors Dashboard</a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Connect</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Twitter</a>
                            <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Instagram</a>
                            <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Discord</a>
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid var(--border-light)',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    color: 'var(--text-tertiary)',
                    fontSize: '0.85rem'
                }}>
                    &copy; {new Date().getFullYear()} Story Teller. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
