import Link from 'next/link';
import SeoHead from '../components/ui/SeoHead';

export default function Custom404() {
  return (
    <>
      <SeoHead
        title="Page Not Found — NetTrace"
        description="The page you are looking for does not exist."
        path="/404"
      />
      <div className="container" style={{ textAlign: 'center', paddingTop: 80 }}>
        <h1 style={{ fontSize: 64, fontWeight: 700, color: 'var(--accent)', marginBottom: 8 }}>
          404
        </h1>
        <p style={{ fontSize: 18, color: 'var(--ink-3)', marginBottom: 32 }}>
          This page doesn't exist.
        </p>
        <Link href="/" className="tool-btn" style={{ display: 'inline-flex', padding: '12px 28px' }}>
          Back to Home
        </Link>
      </div>
    </>
  );
}
