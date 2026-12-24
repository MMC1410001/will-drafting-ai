import { FileText, Shield, Gift, FileCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const offerings = [
  {
    icon: FileText,
    title: 'Will',
    description: 'Ensure your wishes are honored with a legally sound Will tailored to Indian succession laws.',
  },
  {
    icon: Shield,
    title: 'Trust',
    description: 'Protect your assets and provide for your loved ones through strategic trust structures.',
  },
  {
    icon: Gift,
    title: 'Gift Deed',
    description: 'Transfer property or assets to family members with proper documentation and tax planning.',
  },
  {
    icon: FileCheck,
    title: 'Power of Attorney',
    description: 'Designate trusted individuals to make decisions on your behalf when needed.',
    comingSoon: true,
  },
];

export default function OfferingsGrid() {
  return (
    <section className="w-full py-16">
      <div className="max-w-content mx-auto px-6">
        <h2 className="text-center mb-12">Everything you need for a complete estate plan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offerings.map((offering) => {
            const Icon = offering.icon;
            return (
              <Card key={offering.title} className={`border-brand-divider relative ${offering.title !== 'Will' ? 'opacity-75' : ''}`}>
                {offering.comingSoon && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="text-xs">
                      Coming Soon
                    </Badge>
                  </div>
                )}
                <CardHeader>
                  <div className="w-12 h-12 bg-brand-blue/5 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={24} className="text-brand-blue" strokeWidth={1.5} />
                  </div>
                  <CardTitle className="text-xl font-serif">{offering.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-brand-muted text-base">
                    {offering.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
