import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-brand-divider bg-brand-white py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          {/* <nav className="flex gap-6">
            <Link href="/privacy" className="text-sm text-brand-muted hover:text-brand-blue no-underline">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-brand-muted hover:text-brand-blue no-underline">
              Terms
            </Link>
            <Link href="/contact" className="text-sm text-brand-muted hover:text-brand-blue no-underline">
              Contact
            </Link>
          </nav> */}
          <div className="text-sm text-brand-muted">
            © Acmewill.ai 2025 · Built with care in India 🇮🇳
          </div>
        </div>
      </div>
    </footer>
  );
}
