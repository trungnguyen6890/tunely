import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="container">
            <div className="empty-state">
                <div className="empty-state__icon">🔇</div>
                <div className="empty-state__title">404 — Page not found</div>
                <p style={{ color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-6)' }}>
                    This track doesn't exist. Let's get you back to the music.
                </p>
                <Link to="/" className="btn-follow" style={{ display: 'inline-flex' }}>
                    ← Back to Discover
                </Link>
            </div>
        </div>
    );
}
