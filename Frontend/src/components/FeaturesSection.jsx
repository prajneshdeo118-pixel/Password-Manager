import { ShieldCheck, RefreshCw, Monitor, ArrowRight } from 'lucide-react';
import shield from '../assets/LockGood.png';
import cloud from '../assets/CloudMultiple.png';
import connectivity from '../assets/MultipleDevices.png';
const features = [
  {
    id: 'zero-knowledge',
    icon: (
      <div className="relative">
        <img src={shield} alt="shield" />
      </div>
    ),
    title: 'Zero-Knowledge',
    description:
      'Your master password never leaves your device. Encryption happens locally before transmission.'
  },
  {
    id: 'cloud-sync',
    icon: (
      <div className="relative">
        <img src={cloud} alt="cloud" />
      </div>

    ),
    title: 'Instant Cloud Sync',
    description:
      'Seamlessly synchronize your vault across all devices in real-time, backed by enterprise-grade global CDNs.'
  },
  {
    id: 'multi-device',
    icon: (
      <div className="flex items-center gap-1">
        <img src={connectivity} alt="connectivity" />
      </div>
    ),
    title: 'Cross-Platform Access',
    description:
      'Access your vault from any device — desktop, tablet, or mobile — with a consistent and secure experience.'
  },
];

const FeatureCard = ({ feature }) => {
  return (
    <div
      id={`feature-${feature.id}`}
      className="bg-white border border-gray-border rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 group"
    >
      <div className="mb-6">{feature.icon}</div>
      <h3 className="text-lg font-bold text-dark mb-2">{feature.title}</h3>
      <p className="text-gray-text text-sm leading-relaxed mb-4">
        {feature.description}
      </p>
      <a
        href={feature.linkHref}
        className="inline-flex items-center gap-1 text-primary font-medium text-sm hover:gap-2 transition-all duration-200 no-underline group/link"
      >
        {feature.linkText}
      </a>
    </div>
  );
};

const FeaturesSection = () => {
  return (
    <section className="py-20 px-6 bg-white" id="features">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-dark mb-3">
            Uncompromising Infrastructure
          </h2>
          <p className="text-gray-text text-base max-w-md mx-auto">
            Engineered for environments where failure is not an option.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
