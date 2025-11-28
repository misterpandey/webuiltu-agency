import React from "react";
import {
  Award,
  Target,
  Palette,
  TrendingUp,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  Phone,
  Sparkles,
  Layers,
  Eye,
  Heart,
  Zap,
  Crown,
  Lightbulb,
  FileText,
  PenTool,
  Image,
  MessageSquare,
  BarChart3,
  Globe,
  ShoppingBag,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Animated Counter
const AnimatedCounter = ({
  end,
  duration = 2,
  suffix = "",
}: {
  end: number;
  duration?: number;
  suffix?: string;
}) => {
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    let start = 0;
    let startTime: number;
    let raf: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * (end - start) + start));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [end, duration]);
  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

// HERO SECTION
const HeroSection = () => (
  <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-black via-marketing-950/50 to-black pt-20 overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 opacity-10 pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
    </div>
    {/* Floating Icons */}
    <div className="absolute inset-0 pointer-events-none">
      <Award className="w-10 h-10 text-marketing-400/10 absolute top-24 left-10" />
      <Crown className="w-10 h-10 text-marketing-400/10 absolute top-40 right-20" />
      <Palette className="w-10 h-10 text-marketing-400/10 absolute bottom-40 left-20" />
      <Heart className="w-10 h-10 text-marketing-400/10 absolute bottom-20 right-10" />
      <Target className="w-10 h-10 text-marketing-400/10 absolute top-1/2 left-5" />
      <Lightbulb className="w-10 h-10 text-marketing-400/10 absolute top-1/3 right-10" />
    </div>
    {/* Content */}
    <div className="relative z-10 container mx-auto px-6 text-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-marketing-500/20 border border-marketing-500/30 rounded-full text-marketing-300 text-sm mb-8 backdrop-blur-sm">
        <Sparkles className="w-4 h-4 animate-pulse" />
        Strategic Brand Development
      </div>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 md:mb-8 tracking-tight leading-tight">
        <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white/95 to-white/80">
          Build Iconic Brands
        </span>
        <br />
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-marketing-400 via-marketing-500 to-marketing-600">
          That Dominate Markets
        </span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl leading-relaxed tracking-wide max-w-3xl mx-auto px-4 text-white/80 font-medium pb-8">
        Create distinctive brand identities that resonate deeply with your
        target audience. We craft memorable brands that stand out and drive
        lasting connections.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button className="group bg-gradient-to-r from-marketing-500 to-marketing-600 hover:from-marketing-600 hover:to-marketing-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2">
          <Crown className="w-5 h-5" />
          Build Your Brand
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        <button className="group border border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm flex items-center gap-2">
          <Eye className="w-4 h-4" />
          View Our Work
        </button>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
        {[
          {
            number: 250,
            suffix: "+",
            label: "Brands Created",
            icon: <Award className="w-5 h-5" />,
          },
          {
            number: 95,
            suffix: "%",
            label: "Brand Recognition",
            icon: <TrendingUp className="w-5 h-5" />,
          },
          {
            number: 100,
            suffix: "+",
            label: "Happy Clients",
            icon: <Users className="w-5 h-5" />,
          },
          {
            number: 98,
            suffix: "%",
            label: "Client Retention",
            icon: <Star className="w-5 h-5" />,
          },
        ].map((stat, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
          >
            <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-r from-marketing-500 to-marketing-600 rounded-xl flex items-center justify-center text-white">
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600 mb-2">
              <AnimatedCounter end={stat.number} suffix={stat.suffix} />
            </div>
            <div className="text-white/70 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// SERVICES SECTION
const ServicesSection = () => {
  const services = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Brand Strategy & Positioning",
      description:
        "Define your unique market position with comprehensive strategy that sets you apart from competitors.",
      features: [
        "Market Research",
        "Competitor Analysis",
        "Target Audience",
        "Value Proposition",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <PenTool className="w-6 h-6" />,
      title: "Logo & Visual Identity",
      description:
        "Create memorable logos and cohesive visual systems that capture your brand essence.",
      features: ["Logo Design", "Color Palette", "Typography", "Brand Marks"],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Brand Messaging Framework",
      description:
        "Craft compelling narratives and messaging that connects emotionally with your audience.",
      features: [
        "Brand Voice",
        "Taglines",
        "Key Messages",
        "Story Development",
      ],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Brand Guidelines",
      description:
        "Comprehensive documentation ensuring consistent brand application across all touchpoints.",
      features: ["Style Guide", "Usage Rules", "Templates", "Asset Library"],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Market Differentiation",
      description:
        "Stand out in crowded markets with unique positioning and differentiation strategies.",
      features: [
        "USP Development",
        "Competitive Edge",
        "Market Gaps",
        "Innovation Strategy",
      ],
      color: "from-yellow-500 to-amber-500",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Brand Experience Design",
      description:
        "Create memorable interactions at every customer touchpoint for lasting impressions.",
      features: [
        "Customer Journey",
        "Touch Points",
        "Experience Mapping",
        "Emotional Connection",
      ],
      color: "from-rose-500 to-pink-500",
    },
  ];
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-black via-marketing-950/30 to-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600">
            Our Brand Development Services
          </h2>
          <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
            Comprehensive brand building solutions that create lasting impact
            and market leadership.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-marketing-500/30 transition-all duration-300 group"
            >
              <div
                className={`w-14 h-14 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {service.title}
              </h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="w-4 h-4 text-marketing-400 flex-shrink-0" />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// BRAND ELEMENTS SECTION
const BrandElementsSection = () => {
  const elements = [
    {
      icon: <Crown className="w-5 h-5" />,
      title: "Brand Identity",
      description: "Visual and verbal brand elements",
    },
    {
      icon: <Palette className="w-5 h-5" />,
      title: "Design System",
      description: "Cohesive visual language",
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: "Brand Voice",
      description: "Consistent communication tone",
    },
    {
      icon: <Image className="w-5 h-5" />,
      title: "Brand Assets",
      description: "Logo variations and graphics",
    },
    {
      icon: <Layers className="w-5 h-5" />,
      title: "Brand Architecture",
      description: "Portfolio organization",
    },
    {
      icon: <ShoppingBag className="w-5 h-5" />,
      title: "Packaging Design",
      description: "Product presentation",
    },
  ];
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-marketing-500/5 via-transparent to-marketing-600/5" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600">
            Complete Brand Elements
          </h2>
          <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
            Every component needed for a strong, consistent brand presence.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {elements.map((element, index) => (
            <div
              key={index}
              className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-marketing-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-marketing-500 to-marketing-600 rounded-lg flex items-center justify-center mb-4 text-white">
                {element.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                {element.title}
              </h3>
              <p className="text-white/70">{element.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// PROCESS SECTION
const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      title: "Brand Discovery",
      description:
        "Deep dive into your business, values, competitors, and target audience to understand your brand essence.",
      icon: <Lightbulb className="w-6 h-6" />,
    },
    {
      number: "02",
      title: "Strategy Development",
      description:
        "Crafting comprehensive brand strategy including positioning, messaging, and differentiation.",
      icon: <Target className="w-6 h-6" />,
    },
    {
      number: "03",
      title: "Visual Identity Creation",
      description:
        "Designing logos, color palettes, typography, and all visual elements that represent your brand.",
      icon: <Palette className="w-6 h-6" />,
    },
    {
      number: "04",
      title: "Brand Implementation",
      description:
        "Rolling out your brand across all touchpoints with comprehensive guidelines and support.",
      icon: <Zap className="w-6 h-6" />,
    },
  ];
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-black via-marketing-950/30 to-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600">
            Our Brand Building Process
          </h2>
          <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
            A strategic approach to creating powerful, memorable brands that
            last.
          </p>
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-marketing-500 to-marketing-600" />
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? "text-right" : "text-left"
                  }`}
                >
                  <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
                    <div
                      className={`flex items-center gap-4 mb-4 ${
                        index % 2 === 0 ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-marketing-500 to-marketing-600 rounded-xl flex items-center justify-center text-white">
                        {step.icon}
                      </div>
                      <span className="text-4xl font-bold text-marketing-400/30">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="w-8 h-8 bg-gradient-to-r from-marketing-500 to-marketing-600 rounded-full border-4 border-black z-10 relative" />
                </div>
                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// TESTIMONIALS SECTION
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sneha Reddy",
      position: "Founder",
      company: "Wellness Co",
      image: "/review1.jpg",
      rating: 5,
      text: "WeBuilt_U transformed our brand identity completely. We now stand out in a crowded market!",
    },
    {
      name: "Karan Malhotra",
      position: "CEO",
      company: "Tech Ventures",
      image: "/review2.jpg",
      rating: 5,
      text: "Their strategic approach to branding helped us connect with our audience like never before.",
    },
    {
      name: "Anjali Verma",
      position: "Marketing Director",
      company: "Fashion House",
      image: "/review3.jpg",
      rating: 5,
      text: "The brand identity they created is stunning and perfectly captures our essence.",
    },
  ];
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600">
            Brand Success Stories
          </h2>
          <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
            See how we've helped businesses build iconic brands.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-marketing-500/30 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-marketing-500/30"
                />
                <div>
                  <h4 className="text-lg font-semibold text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-white/60 text-sm">
                    {testimonial.position}
                  </p>
                  <p className="text-marketing-400 text-sm">
                    {testimonial.company}
                  </p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-marketing-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-white/80 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA SECTION
const CTASection = () => (
  <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-black via-marketing-950/50 to-black">
    <div className="container mx-auto px-6 relative z-10">
      <div className="text-center bg-gradient-to-r from-marketing-500/20 to-marketing-600/10 rounded-3xl p-12 border border-marketing-500/20">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Ready to Build
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600">
            Your Iconic Brand?
          </span>
        </h2>
        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          Let's create a brand that stands out and drives lasting connections
          with your audience. Start your brand journey today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-marketing-500 to-marketing-600 hover:from-marketing-600 hover:to-marketing-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
            <Crown className="w-5 h-5" />
            Start Brand Development
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="border border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2">
            <Phone className="w-5 h-5" />
            Schedule Consultation
          </button>
        </div>
      </div>
    </div>
  </section>
);

// MAIN PAGE
const BrandDevelopment = () => (
  <div className="min-h-screen bg-black">
    <Navbar />
    <HeroSection />
    <ServicesSection />
    <BrandElementsSection />
    <ProcessSection />
    <TestimonialsSection />
    <CTASection />
    <Footer />
  </div>
);

export default BrandDevelopment;
