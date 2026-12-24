import { Metadata } from 'next';
import Link from 'next/link';
import { Clock, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import blogData from '@/data/blog.json';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Estate Planning Insights - Acmewill.ai',
  description: 'Expert insights on Wills, estate planning, and legacy protection in India. Learn from real cases and practical advice.',
};

export default function BlogsPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full py-16 md:py-20 bg-[#23323B]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h1 className="text-h1 font-serif font-bold text-white mb-4">
            Estate Planning Insights
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Real stories, expert advice, and practical guidance to help you protect your legacy and secure your family's future.
          </p>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="w-full py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="space-y-8">
            {blogData.map((post, index) => (
              <Link key={post.id} href={`/blogs/${post.id}`} className="block">
                <Card className="border border-gray-200 hover:border-[#23323B] transition-all duration-300 hover:shadow-lg bg-white">
                  <div className="flex flex-col md:flex-row">
                    {/* Image */}
                    <div className="md:w-1/3 relative">
                      <Image 
                        src={post.imgUrl} 
                        width={400} 
                        height={250} 
                        alt={post.title}
                        className="w-full h-48 md:h-full object-cover rounded-tl-lg rounded-tr-lg md:rounded-tr-none md:rounded-bl-lg"
                      />
                    </div>
                    
                    {/* Content */}
                    <div className="md:w-2/3 p-6 md:p-8">
                      <CardHeader className="p-0 mb-4">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <Badge variant="secondary" className="bg-[#23323B]/10 text-[#23323B] hover:bg-[#23323B]/20">
                            {post.readTime}
                          </Badge>
                          <div className="flex items-center text-sm text-gray-600">
                            <User className="w-4 h-4 mr-1" />
                            {post.author}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="w-4 h-4 mr-1" />
                            {post.date}
                          </div>
                        </div>
                        <CardTitle className="text-xl md:text-2xl font-serif text-[#23323B] leading-tight hover:text-[#23323B]/80 transition-colors">
                          {post.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="p-0">
                        <p className="text-gray-700 text-base leading-relaxed mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        
                        {/* AI Summary */}
                        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                          <p className="text-sm text-blue-800 font-medium mb-1">Key Takeaway:</p>
                          <p className="text-sm text-blue-700">{post.aiSummary}</p>
                        </div>
                        
                        <div className="mt-4">
                          <span className="inline-flex items-center text-[#23323B] font-medium hover:text-[#23323B]/80 transition-colors">
                            Read full article →
                          </span>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          
          {/* Call to Action */}
          <div className="mt-12 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <h3 className="text-2xl font-serif font-semibold text-[#23323B] mb-4">
                Ready to Create Your Will?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Don't let your family face the uncertainty and legal battles described in these articles. 
                Create your legally valid Will today with Acmewill.ai.
              </p>
              <Link 
                href="/#readiness" 
                className="inline-flex items-center bg-[#23323B] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#23323B]/90 transition-colors"
              >
                Speak to a Legal Expert
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
