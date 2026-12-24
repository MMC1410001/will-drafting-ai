import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Acmewill.ai',
  description: 'Privacy Policy and data protection practices for Acmewill.ai',
};

export default function PrivacyPage() {
  return (
    <div className="w-full py-20">
      <div className="max-w-content mx-auto px-6">
        <h1 className="mb-8">Privacy Policy</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-brand-muted mb-6">
            Your privacy is important to us. This Privacy Policy outlines how Acmewill.ai
            collects, uses, and protects your personal information.
          </p>
          <p className="text-brand-muted">
            Detailed privacy policy coming soon. For questions, contact us at{' '}
            <a href="mailto:user@example.com" className="text-brand-blue">
              user@example.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
