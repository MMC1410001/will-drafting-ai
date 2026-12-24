import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="w-full py-20 md:py-32">
      <div className="max-w-content mx-auto px-6 text-center">
        <h1 className="mb-6">Plan today, protect tomorrow.</h1>
        <p className="text-xl md:text-2xl text-brand-muted mb-12 max-w-2xl mx-auto">
          Estate Planning Platform India | Secure Your Family's Future
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shraddha">
            <Button size="lg" className="bg-brand-blue text-white hover:bg-brand-blue/90 text-base px-8">
              Talk to Shraddha
            </Button>
          </Link>
          <Link href="/early-access">
            <Button size="lg" variant="outline" className="border-brand-blue text-brand-blue hover:bg-brand-blue/5 text-base px-8">
              Join Early Access
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
