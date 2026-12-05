import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="frame inner-page">
      <h1>Page not found</h1>
      <Link href="/" className="text-action">Back to the homepage</Link>
    </main>
  );
}
