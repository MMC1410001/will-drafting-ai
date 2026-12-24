import { Heart, Home, Users } from 'lucide-react';

const stories = [
  {
    icon: Heart,
    title: "Priya's Peace of Mind",
    description: "A single mother of two, Priya created her Will in 15 minutes. Now she sleeps soundly knowing her children's future is secured.",
  },
  {
    icon: Home,
    title: "Rajesh's Family Home",
    description: 'After his father passed without a Will, Rajesh spent years in court. He vowed his family would never face the same.',
  },
  {
    icon: Users,
    title: 'The Kumar Trust',
    description: 'Three generations protected. The Kumar family used a Trust to preserve their ancestral property and values.',
  },
];

export default function StoryStrip() {
  return (
    <section className="w-full py-16 bg-gray-50">
      <div className="max-w-content mx-auto px-6">
        <h2 className="text-center mb-12">Real Stories, Real Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((story) => {
            const Icon = story.icon;
            return (
              <div
                key={story.title}
                className="bg-white p-6 rounded-lg border border-brand-divider"
              >
                <div className="w-10 h-10 bg-brand-blue/5 rounded-full flex items-center justify-center mb-4">
                  <Icon size={20} className="text-brand-blue" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif mb-3">{story.title}</h3>
                <p className="text-brand-muted text-base">{story.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
