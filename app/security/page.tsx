import { Metadata } from 'next';
import { Lock, Shield, Eye, FileCheck, Server, Key } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Security - Acmewill.ai',
  description: 'Your data, your control. Learn about our security measures and data protection practices.',
};

export default function SecurityPage() {
  return (
    <div className="w-full">
      <section className="w-full py-20 bg-gray-50">
        <div className="max-w-content mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6">Your data. Your control.</h1>
              <p className="text-xl text-brand-muted mb-6">
                We understand that estate planning involves your most sensitive information.
                That's why security and privacy are built into everything we do.
              </p>
              <p className="text-brand-muted mb-6">
                Acmewill.ai employs bank-grade encryption, strict access controls, and
                follows all Indian data protection regulations including DPDP compliance.
              </p>
              <p className="text-brand-muted">
                Your information is yours alone. We never share, sell, or use your data
                for any purpose beyond providing you with estate planning services.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-64 h-64 bg-brand-blue/5 rounded-full flex items-center justify-center">
                <Lock size={120} className="text-brand-blue" strokeWidth={1} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="max-w-content mx-auto px-6">
          <h2 className="text-center mb-12">Our Security Measures</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <div className="w-12 h-12 bg-brand-blue/5 rounded-lg flex items-center justify-center mb-4">
                <Shield size={24} className="text-brand-blue" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3">End-to-End Encryption</h3>
              <p className="text-brand-muted">
                All data is encrypted both in transit and at rest using industry-standard
                AES-256 encryption protocols.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-brand-blue/5 rounded-lg flex items-center justify-center mb-4">
                <Eye size={24} className="text-brand-blue" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3">Privacy by Design</h3>
              <p className="text-brand-muted">
                We collect only what's necessary and never share your information with
                third parties without explicit consent.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-brand-blue/5 rounded-lg flex items-center justify-center mb-4">
                <FileCheck size={24} className="text-brand-blue" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3">DPDP Compliant</h3>
              <p className="text-brand-muted">
                Fully compliant with India's Digital Personal Data Protection Act and
                all applicable data privacy regulations.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-brand-blue/5 rounded-lg flex items-center justify-center mb-4">
                <Server size={24} className="text-brand-blue" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3">Secure Infrastructure</h3>
              <p className="text-brand-muted">
                Hosted on enterprise-grade cloud infrastructure with 99.9% uptime
                and automatic backups.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-brand-blue/5 rounded-lg flex items-center justify-center mb-4">
                <Key size={24} className="text-brand-blue" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3">Access Control</h3>
              <p className="text-brand-muted">
                Multi-factor authentication and role-based access ensure only authorized
                individuals can view sensitive data.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-brand-blue/5 rounded-lg flex items-center justify-center mb-4">
                <Lock size={24} className="text-brand-blue" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3">Regular Audits</h3>
              <p className="text-brand-muted">
                Continuous security monitoring and regular third-party audits to ensure
                the highest protection standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16 bg-gray-50">
        <div className="max-w-content mx-auto px-6">
          <h2 className="text-center mb-12">Your Data Rights</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-lg border border-brand-divider">
              <h3 className="text-lg font-serif mb-2">Right to Access</h3>
              <p className="text-brand-muted">
                You can request a copy of all personal data we hold about you at any time,
                delivered in a portable format.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-brand-divider">
              <h3 className="text-lg font-serif mb-2">Right to Correction</h3>
              <p className="text-brand-muted">
                You maintain full control to update or correct any information in your account
                whenever needed.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-brand-divider">
              <h3 className="text-lg font-serif mb-2">Right to Deletion</h3>
              <p className="text-brand-muted">
                You can request complete deletion of your account and all associated data.
                We'll comply within 30 days.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-brand-divider">
              <h3 className="text-lg font-serif mb-2">Right to Portability</h3>
              <p className="text-brand-muted">
                Export your data in standard formats to transfer to other services if you choose.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="max-w-content mx-auto px-6 text-center">
          <h2 className="mb-4">Questions About Security?</h2>
          <p className="text-brand-muted text-lg mb-8 max-w-2xl mx-auto">
            Our security team is available to address any concerns you may have about
            data protection and privacy.
          </p>
          <a
            href="mailto:user@example.com"
            className="text-brand-blue hover:opacity-80 text-lg font-medium no-underline"
          >
            user@example.com
          </a>
        </div>
      </section>
    </div>
  );
}
