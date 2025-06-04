// File: src/app/components/LandingPage/TestimonialsSection.tsx
import React from 'react';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    { quote: "Reply Master AI has revolutionized our Facebook presence! We're saving **15+ hours/week** and our engagement has skyrocketed.", author: "Sarah J., Marketing Director", company: "E-commerce Brand", stat: "Boosted engagement by 45%", logo: "Company Logo 1" },
    { quote: "The negative feedback alerts are a game-changer. We can now address customer issues instantly, turning potential crises into opportunities.", author: "Mark T., Small Business Owner", company: "Local Restaurant", stat: "90% faster issue resolution", logo: "Company Logo 2" },
    { quote: "Our inbox used to be overwhelming. Now, Reply Master AI handles **90% of our routine inquiries**. It's like having an extra team member!", author: "Emily R., Community Manager", company: "Tech Startup", stat: "Customer satisfaction up 20%", logo: "Company Logo 3" },
  ];

  return (
    <section id="testimonials" className="py-16 bg-gray-50 animate-on-scroll">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Trusted by Growing Businesses Everywhere
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="testimonial-card animate-on-scroll-child hover:shadow-lg transition-shadow duration-300"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <p className="text-lg text-gray-700 italic mb-4" dangerouslySetInnerHTML={{ __html: testimonial.quote.replace(/\*\*(.*?)\*\*/g, '<strong class="text-blue-600">$1</strong>') }}></p>
              <p className="font-semibold text-gray-800">- {testimonial.author}</p>
              <p className="text-sm text-gray-500">{testimonial.company} <span className="font-bold text-blue-600">| {testimonial.stat}</span></p>
              <div className="mt-4 h-8 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 text-xs">{testimonial.logo}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default TestimonialsSection;
