import { Shield, Lock, CheckCircle } from 'lucide-react';

export default function SecurityBadges() {
  return (
    <section className="w-full py-16">
      <div className="max-w-content mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="mb-4">Trusted & Secure</h2>
          <p className="text-brand-muted text-lg">
            Your privacy and data security are our highest priorities
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center">
              <Shield size={28} className="text-brand-blue" strokeWidth={1.5} />
            </div>
            <span className="text-sm font-medium text-brand-text">Bank-Grade Security</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center">
              <Lock size={28} className="text-brand-blue" strokeWidth={1.5} />
            </div>
            <span className="text-sm font-medium text-brand-text">DPDP Compliant</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center">
              <CheckCircle size={28} className="text-brand-blue" strokeWidth={1.5} />
            </div>
            <span className="text-sm font-medium text-brand-text">Legal Expert Verified</span>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-brand-muted">
            Partnered with leading legal advisors and security experts across India
          </p>
        </div>
      </div>
    </section>
  );
}
