import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-lighter via-white to-white">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -top-12 -right-24 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 pt-20 pb-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white border border-primary/20 rounded-full px-4 py-2 mb-8 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">
            Military-Grade Encryption
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-dark leading-tight mb-4">
          Absolute Security for Your
          <br />
          <span className="text-primary">Digital Assets</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-text text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          GuardianVault provides zero-knowledge architecture to ensure your
          sensitive data remains inaccessible to everyone. Including us.
        </p>

        {/* CTA Button */}
        <Link
          to="/register"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 no-underline group"
        >
          Get Started Now
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
