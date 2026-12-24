'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CheckCircle } from 'lucide-react';
import {
  getOrCreateLead,
  updateLeadEmail,
  queueEmail,
} from '@/lib/lead-tracking';
import type { Lead } from '@/lib/types/database';

export default function EarlyAccessPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    ageBracket: '',
    consent: false,
    wantsPlaybook: '',

  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [lead, setLead] = useState<Lead | null>(null);

  useEffect(() => {
    const initLead = async () => {
      const currentLead = await getOrCreateLead();
      setLead(currentLead);

      if (currentLead) {
        // Event tracking removed
      }
    };

    initLead();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!lead) {
      alert('Unable to process request. Please refresh the page and try again.');
      return;
    }

    setIsSubmitting(true);

    try {
      //await updateLeadEmail(lead.id, formData.email, true);

      await queueEmail(lead.id, formData.email, 'early_access_welcome');

      // Event tracking removed

      setIsSuccess(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="w-full min-h-[80vh] flex items-center justify-center">
        <div className="max-w-md mx-auto px-6 text-center">
          <div className="mb-6 animate-fade-in">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={40} className="text-green-600" />
            </div>
            <h1 className="text-3xl mb-4">Welcome to Acmewill.ai</h1>
            <p className="text-xl text-brand-muted mb-6">
              Thank you for joining our early access program!
            </p>
            <p className="text-brand-muted">
              We'll be in touch soon with exclusive access to Shraddha and our estate planning
              tools. Check your email for next steps.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <section className="w-full py-20 bg-gray-50">
        <div className="max-w-content mx-auto px-6 text-center">
          <h1 className="mb-6">Join Early Access</h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto">
            Be among the first to experience India's most advanced AI-led estate planning
            platform. Limited spots available.
          </p>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="max-w-md mx-auto px-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ageBracket">Age Bracket (Optional)</Label>
              <Select
                value={formData.ageBracket}
                onValueChange={(value) => setFormData({ ...formData, ageBracket: value })}
              >
                <SelectTrigger id="ageBracket">
                  <SelectValue placeholder="Select your age bracket" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="18-30">18-30 years</SelectItem>
                  <SelectItem value="31-45">31-45 years</SelectItem>
                  <SelectItem value="46-60">46-60 years</SelectItem>
                  <SelectItem value="60+">60+ years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-start gap-3 pt-2">
              <Checkbox
                id="consent"
                checked={formData.consent}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, consent: checked as boolean })
                }
                required
              />
              <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer">
                I consent to Acmewill.ai storing my information and contacting me about
                early access. I understand my data will be handled according to the{' '}
                <a href="/privacy" className="text-brand-blue underline">
                  Privacy Policy
                </a>
                .
              </Label>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-brand-blue text-white hover:bg-brand-blue/90"
              disabled={isSubmitting || !formData.consent}
            >
              {isSubmitting ? 'Submitting...' : 'Request Early Access'}
            </Button>
          </form>

          <div className="mt-12 pt-12 border-t border-brand-divider">
            <h3 className="text-lg font-serif mb-4 text-center">What You'll Get</h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-brand-blue mt-1">✓</span>
                <span className="text-brand-muted">
                  Priority access to Shraddha AI companion
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-blue mt-1">✓</span>
                <span className="text-brand-muted">
                  Exclusive early-bird pricing and features
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-blue mt-1">✓</span>
                <span className="text-brand-muted">
                  Direct input into product development
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-blue mt-1">✓</span>
                <span className="text-brand-muted">
                  Free consultation with our estate planning experts
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
