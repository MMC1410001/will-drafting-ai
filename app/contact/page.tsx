import { Metadata } from 'next';
import { Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us - Acmewill.ai',
  description: 'Get in touch with the Acmewill.ai team',
};

export default function ContactPage() {
  return (
    <div className="w-full">
      <section className="w-full py-20 bg-gray-50">
        <div className="max-w-content mx-auto px-6 text-center">
          <h1 className="mb-6">Get in Touch</h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto">
            Have questions about estate planning or our platform? We're here to help.
          </p>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="max-w-content mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-white p-8 rounded-lg border border-brand-divider text-center">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle size={28} className="text-brand-blue" />
              </div>
              <h3 className="text-xl font-serif mb-3">Talk to Shraddha</h3>
              <p className="text-brand-muted mb-6">
                Get instant answers to your estate planning questions from our AI companion.
              </p>
              <Link href="/shraddha">
                <Button className="bg-brand-blue text-white hover:bg-brand-blue/90">
                  Start Chat
                </Button>
              </Link>
            </div>

            <div className="bg-white p-8 rounded-lg border border-brand-divider text-center">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail size={28} className="text-brand-blue" />
              </div>
              <h3 className="text-xl font-serif mb-3">Email Us</h3>
              <p className="text-brand-muted mb-6">
                For detailed inquiries or support, reach out to our team directly.
              </p>
              <a
                href="mailto:user@example.com"
                className="inline-block text-brand-blue hover:opacity-80 font-medium"
              >
                user@example.com
              </a>
            </div>
          </div>

          <div className="mt-16 text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif mb-4">Office Hours</h3>
            <p className="text-brand-muted mb-2">
              Monday - Friday: 9:00 AM - 6:00 PM IST
            </p>
            <p className="text-brand-muted">
              We typically respond within 24 hours during business days.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
