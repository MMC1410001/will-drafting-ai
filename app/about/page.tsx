import { Metadata } from 'next';
import { Target, Users, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - Acmewill.ai',
  description: 'Making legacy planning simple and human. Learn about our mission to bring estate planning to every Indian family.',
};

export default function AboutPage() {
  return (
    <div className="w-full">
      <section className="w-full py-20 bg-gray-50">
        <div className="max-w-content mx-auto px-6 text-center">
          <h1 className="mb-6 text-[#23323B]">Making legacy planning simple and human</h1>
          <p className="text-xl text-[#3B4A52] max-w-3xl mx-auto">
            We believe every family deserves the peace of mind that comes from proper estate planning.
            Acmewill.ai combines cutting-edge AI with deep legal expertise to make this essential
            protection accessible to all.
          </p>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="max-w-content mx-auto px-6">
          <h2 className="text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_12px_rgba(59,130,246,0.25)] transition-all duration-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                <Heart size={28} className="text-brand-muted" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3">Empathy First</h3>
              <p className="text-brand-muted">
                We understand that estate planning touches on sensitive family matters.
                Every interaction is designed with compassion and care.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_12px_rgba(59,130,246,0.25)] transition-all duration-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                <Target size={28} className="text-brand-muted" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3">Radical Simplicity</h3>
              <p className="text-brand-muted">
                Legal complexity shouldn't stand in the way of protecting your family.
                We distill decades of expertise into clear, actionable guidance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_12px_rgba(59,130,246,0.25)] transition-all duration-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                <Users size={28} className="text-brand-muted" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3">Trust & Transparency</h3>
              <p className="text-brand-muted">
                Your data, your control. We maintain the highest standards of security
                and never share your information without explicit consent.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16 bg-gray-50">
        <div className="max-w-content mx-auto px-6">
          <h2 className="text-center text-[#23323B] mb-12">Our Journey</h2>
          <div className="space-y-8 max-w-3xl mx-auto">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-brand-blue font-serif text-lg">
                2024
              </div>
              <div>
                <h3 className="text-xl text-[#3B4A52] font-serif mb-2">Founded with Purpose</h3>
                <p className="text-brand-muted">
                  Acmewill.ai was born from a simple observation: millions of Indian families
                  lack proper estate planning, not from neglect, but from complexity and cost barriers.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-brand-blue font-serif text-lg">
                2024
              </div>
              <div>
                <h3 className="text-xl text-[#3B4A52] font-serif mb-2">AI Meets Legal Expertise</h3>
                <p className="text-brand-muted">
                  We assembled a team of India's leading estate planning attorneys and AI researchers
                  to build Shraddha, our empathetic AI companion trained on thousands of real cases.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-brand-blue font-serif text-lg">
                2025
              </div>
              <div>
                <h3 className="text-xl text-[#3B4A52] font-serif mb-2">Opening Access to All</h3>
                <p className="text-brand-muted">
                  Today, we're opening our platform to early adopters who want to secure their
                  family's future with the most advanced estate planning tools in India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="max-w-content mx-auto px-6">
          <h2 className="text-center mb-12">Expert Advisory Board</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="text-lg font-serif mb-1">Dr. Anjali Mehta</h3>
              <p className="text-sm text-brand-muted mb-2">Senior Estate Planning Counsel</p>
              <p className="text-sm text-brand-muted">
                25+ years advising families on succession planning
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="text-lg font-serif mb-1">Vikram Rao</h3>
              <p className="text-sm text-brand-muted mb-2">Trust & Tax Specialist</p>
              <p className="text-sm text-brand-muted">
                Expert in Indian trust law and tax optimization
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="text-lg font-serif mb-1">Priya Sharma</h3>
              <p className="text-sm text-brand-muted mb-2">Family Law & Mediation</p>
              <p className="text-sm text-brand-muted">
                Specializes in compassionate estate dispute resolution
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
