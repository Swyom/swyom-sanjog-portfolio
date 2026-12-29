import { Component, type ReactNode } from 'react';
import { PROFILE } from '../data/portfolioData';

/** Last-resort fallback so an unexpected render error never leaves a blank page. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="container-page flex min-h-dvh flex-col items-start justify-center gap-4">
        <h1 className="text-3xl font-semibold">This page failed to load</h1>
        <p className="text-mute">
          Reload to try again, or email{' '}
          <a className="link" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          .
        </p>
        <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
          Reload page
        </button>
      </main>
    );
  }
}
