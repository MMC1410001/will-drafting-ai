import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - Acmewill.ai',
  description: 'Terms of Service for using Acmewill.ai platform',
};

export default function TermsPage() {
  return (
    <div className="w-full py-20">
      <div className="max-w-content mx-auto px-6">
        <h1 className="mb-8">Terms of Service</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-brand-muted mb-6">
            These Terms of Service govern your use of the Acmewill.ai platform and services.
          </p>
          <p className="text-brand-muted">
            Detailed terms of service coming soon. For questions, contact us at{' '}
            <a href="mailto:user@example.com" className="text-brand-blue">
              user@example.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
