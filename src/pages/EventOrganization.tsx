import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Calendar,
  Users,
  MapPin,
  Star,
  CheckCircle,
  Award,
  Camera,
  Music,
  Utensils,
  Mic,
  ArrowRight,
  Phone,
  Play,
  Sparkles,
  Heart,
  Trophy,
  Target,
  Zap,
  Lightbulb,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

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
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min(
          (currentTime - startTime) / (duration * 1000),
          1
        );
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };
      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

// Particles Background
const ParticlesBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    const particleCount = window.innerWidth < 768 ? 30 : 50;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(251, 146, 60, 0.1)";
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      setCanvasSize();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
  );
};

// Hero Section
const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.5]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-icon", {
        scale: 0,
        rotation: 360,
        duration: 1,
        stagger: 0.1,
        ease: "back.out(1.7)",
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-marketing-950/50 to-black pt-24 md:pt-20 px-4 md:px-6"
    >
      <ParticlesBackground />
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block">
        {[
          { Icon: Calendar, position: "top-20 left-10", delay: 0 },
          { Icon: Users, position: "top-40 right-20", delay: 0.2 },
          { Icon: Music, position: "bottom-40 left-20", delay: 0.4 },
          { Icon: Camera, position: "bottom-20 right-10", delay: 0.6 },
          { Icon: Award, position: "top-1/2 left-5", delay: 0.8 },
          { Icon: Heart, position: "top-1/3 right-10", delay: 1 },
        ].map(({ Icon, position, delay }, index) => (
          <motion.div
            key={index}
            className={`hero-icon absolute ${position} text-marketing-400/20`}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4 + index * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            }}
          >
            <Icon className="w-8 h-8 md:w-12 md:h-12" />
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-gradient-radial from-marketing-500/20 to-transparent rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 right-0 w-80 h-80 md:w-[500px] md:h-[500px] bg-gradient-radial from-marketing-600/15 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 container mx-auto text-center w-full"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-2 md:px-4 md:py-2 bg-marketing-500/20 border border-marketing-500/30 rounded-full text-marketing-300 text-xs md:text-sm mb-6 md:mb-8 backdrop-blur-sm">
            <Sparkles className="w-3 h-3 md:w-4 md:h-4 animate-pulse" />
            Premium Event Organization
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 lg:mb-8 tracking-tight leading-tight px-2"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white/95 to-white/80 block mb-2">
            Unforgettable Events,
          </span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-marketing-400 via-marketing-500 to-marketing-600 block">
            Crafted to Inspire
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto px-4 text-white/80 font-medium mb-6 md:mb-8"
        >
          From corporate galas to creative launches, we design and deliver
          world-class experiences that connect, engage, and leave a lasting
          impression.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center px-4"
        >
          <button className="w-full sm:w-auto group bg-gradient-to-r from-marketing-500 to-marketing-600 hover:from-marketing-600 hover:to-marketing-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-sm md:text-base">
            <Calendar className="w-4 h-4 md:w-5 md:h-5" />
            Plan Your Event
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto group border border-white/20 text-white hover:bg-white/10 px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2 text-sm md:text-base">
            <Play className="w-3 h-3 md:w-4 md:h-4" />
            View Portfolio
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mt-12 md:mt-16 px-4"
        >
          {[
            {
              number: 500,
              suffix: "+",
              label: "Events Delivered",
              icon: <Calendar className="w-4 h-4 md:w-5 md:h-5" />,
            },
            {
              number: 50,
              suffix: "K+",
              label: "Attendees Engaged",
              icon: <Users className="w-4 h-4 md:w-5 md:h-5" />,
            },
            {
              number: 99,
              suffix: "%",
              label: "Client Satisfaction",
              icon: <Star className="w-4 h-4 md:w-5 md:h-5" />,
            },
            {
              number: 15,
              suffix: "+",
              label: "Cities Covered",
              icon: <MapPin className="w-4 h-4 md:w-5 md:h-5" />,
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/10"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-gradient-to-r from-marketing-500 to-marketing-600 rounded-lg md:rounded-xl flex items-center justify-center text-white">
                {stat.icon}
              </div>
              <div className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600 mb-1 md:mb-2">
                <AnimatedCounter end={stat.number} suffix={stat.suffix} />
              </div>
              <div className="text-white/70 text-xs md:text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

// Event Types Section
const EventTypesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const eventTypes = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Corporate Galas",
      description:
        "Elegant, high-impact events that celebrate milestones and foster business relationships.",
      features: [
        "Annual Meetings",
        "Award Ceremonies",
        "Team Building",
        "Product Launches",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Product Launches",
      description:
        "Buzz-worthy launches that put your brand in the spotlight and drive engagement.",
      features: [
        "Media Coverage",
        "Influencer Engagement",
        "Interactive Demos",
        "Brand Activation",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Trade Shows",
      description:
        "Stand out at exhibitions with immersive booths and interactive experiences.",
      features: [
        "Booth Design",
        "Lead Generation",
        "Product Display",
        "Networking Lounges",
      ],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Award Ceremonies",
      description:
        "Prestigious events that honor excellence and create memorable moments.",
      features: [
        "Stage Production",
        "Celebrity Management",
        "Live Streaming",
        "Red Carpet Events",
      ],
      color: "from-yellow-500 to-amber-500",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Conferences",
      description:
        "Seamless conferences with expert speaker management and flawless logistics.",
      features: [
        "Speaker Coordination",
        "AV Management",
        "Registration Systems",
        "Break-out Sessions",
      ],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Networking Events",
      description:
        "Curated gatherings that spark meaningful connections in exclusive settings.",
      features: [
        "Venue Selection",
        "Catering Excellence",
        "Guest Management",
        "Follow-up Coordination",
      ],
      color: "from-rose-500 to-pink-500",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".event-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 lg:py-24 bg-gradient-to-b from-black via-marketing-950/30 to-black relative overflow-hidden px-4 md:px-6"
    >
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600 px-4">
            Event Types We Master
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto px-4">
            From grand spectacles to intimate gatherings, we deliver excellence
            across every format.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {eventTypes.map((event, index) => (
            <motion.div
              key={index}
              className="event-card bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/20 hover:border-marketing-500/30 transition-all duration-300 group"
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div
                className={`w-12 h-12 md:w-14 md:h-14 bg-gradient-to-r ${event.color} rounded-xl flex items-center justify-center text-white mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {event.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">
                {event.title}
              </h3>
              <p className="text-white/70 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                {event.description}
              </p>
              <div className="space-y-2 md:space-y-3">
                {event.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-center space-x-2 md:space-x-3"
                  >
                    <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-marketing-400 flex-shrink-0" />
                    <span className="text-white/80 text-xs md:text-sm">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Services Section
const ServicesSection = () => {
  const services = [
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "End-to-End Planning",
      description: "From concept to execution, every detail managed.",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Venue Sourcing",
      description: "Unique locations tailored to your event vision.",
    },
    {
      icon: <Camera className="w-5 h-5" />,
      title: "Photo & Video",
      description: "Capture every moment with professional coverage.",
    },
    {
      icon: <Music className="w-5 h-5" />,
      title: "Entertainment",
      description: "Live acts, DJs, and immersive experiences.",
    },
    {
      icon: <Utensils className="w-5 h-5" />,
      title: "Catering",
      description: "Gourmet menus and custom culinary experiences.",
    },
    {
      icon: <Mic className="w-5 h-5" />,
      title: "AV Production",
      description: "Cutting-edge sound, lighting, and staging.",
    },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden px-4 md:px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-marketing-500/5 via-transparent to-marketing-600/5" />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600 px-4">
            All-Inclusive Event Solutions
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto px-4">
            Every aspect handled with creativity, precision, and care.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="p-5 md:p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-marketing-500/30 transition-all duration-300"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-marketing-500 to-marketing-600 rounded-lg flex items-center justify-center mb-3 md:mb-4 text-white">
                {service.icon}
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">
                {service.title}
              </h3>
              <p className="text-white/70 text-sm md:text-base">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Process Timeline
const ProcessSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      number: "01",
      title: "Discovery & Consultation",
      description:
        "We listen to your goals, vision, and requirements to set the foundation for a unique event.",
      icon: <Lightbulb className="w-5 h-5 md:w-6 md:h-6" />,
    },
    {
      number: "02",
      title: "Strategic Planning",
      description:
        "Detailed planning, budgeting, and timeline creation for seamless execution.",
      icon: <Calendar className="w-5 h-5 md:w-6 md:h-6" />,
    },
    {
      number: "03",
      title: "Creative Design",
      description:
        "Bringing your event to life with innovative concepts, branding, and experiences.",
      icon: <Sparkles className="w-5 h-5 md:w-6 md:h-6" />,
    },
    {
      number: "04",
      title: "Flawless Execution",
      description:
        "On-site management and coordination for a smooth, memorable event.",
      icon: <Zap className="w-5 h-5 md:w-6 md:h-6" />,
    },
  ];

  useEffect(() => {
    if (window.innerWidth >= 768) {
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1,
          },
        });

        timeline.from(".process-line", {
          scaleY: 0,
          transformOrigin: "top",
          duration: 1,
        });

        steps.forEach((_, index) => {
          timeline.from(
            `.process-step-${index}`,
            {
              x: index % 2 === 0 ? -100 : 100,
              opacity: 0,
              duration: 0.5,
            },
            "-=0.3"
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 lg:py-24 bg-gradient-to-b from-black via-marketing-950/30 to-black px-4 md:px-6"
    >
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600 px-4">
            Our Event Process
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto px-4">
            A proven methodology that ensures exceptional results every time.
          </p>
        </motion.div>
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-marketing-500 to-marketing-600 process-line" />

          <div className="space-y-8 md:space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`process-step-${index} flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className={`flex-1 w-full ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/20"
                  >
                    <div
                      className={`flex items-center gap-3 md:gap-4 mb-3 md:mb-4 ${
                        index % 2 === 0
                          ? "justify-start md:justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-marketing-500 to-marketing-600 rounded-lg md:rounded-xl flex items-center justify-center text-white flex-shrink-0">
                        {step.icon}
                      </div>
                      <span className="text-3xl md:text-4xl font-bold text-marketing-400/30">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed text-sm md:text-base">
                      {step.description}
                    </p>
                  </motion.div>
                </div>

                <div className="relative hidden md:block">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-marketing-500 to-marketing-600 rounded-full border-4 border-black z-10 relative" />
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      position: "CEO",
      company: "Tech Innovations Ltd",
      image: "/review1.jpg",
      rating: 5,
      text: "WeBuilt_U transformed our annual conference into an unforgettable experience. Every detail was perfect!",
    },
    {
      name: "Rajesh Kumar",
      position: "Marketing Director",
      company: "Modern Solutions",
      image: "/review2.jpg",
      rating: 5,
      text: "Our product launch was a massive success thanks to their creativity and professionalism.",
    },
    {
      name: "Anita Patel",
      position: "Event Manager",
      company: "Creative Agency",
      image: "/review3.jpg",
      rating: 5,
      text: "They orchestrated our gala with such elegance. Our guests are still talking about it!",
    },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden px-4 md:px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600 px-4">
            Client Success Stories
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto px-4">
            Hear from clients who experienced our exceptional event services.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/20 hover:border-marketing-500/30 transition-all duration-300"
            >
              <div className="flex items-center mb-4 md:mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover mr-3 md:mr-4 border-2 border-marketing-500/30"
                />
                <div>
                  <h4 className="text-base md:text-lg font-semibold text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-white/60 text-xs md:text-sm">
                    {testimonial.position}
                  </p>
                  <p className="text-marketing-400 text-xs md:text-sm">
                    {testimonial.company}
                  </p>
                </div>
              </div>
              <div className="flex mb-3 md:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 md:w-5 md:h-5 text-marketing-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-white/80 leading-relaxed italic text-sm md:text-base">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden bg-gradient-to-b from-black via-marketing-950/50 to-black px-4 md:px-6">
      <ParticlesBackground />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-gradient-radial from-marketing-500/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 md:w-[500px] md:h-[500px] bg-gradient-radial from-marketing-600/15 to-transparent rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-marketing-500/20 to-marketing-600/10 rounded-2xl md:rounded-3xl p-8 md:p-12 border border-marketing-500/20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-4 md:mb-6 px-4">
            Ready to Create Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-marketing-400 to-marketing-600 mt-2">
              Perfect Event?
            </span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-white/80 mb-6 md:mb-8 max-w-2xl mx-auto px-4">
            Let's bring your vision to life with our expert event organization
            services. Contact us today for a free consultation.
          </p>
          <motion.div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-gradient-to-r from-marketing-500 to-marketing-600 hover:from-marketing-600 hover:to-marketing-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-sm md:text-base"
            >
              <Calendar className="w-4 h-4 md:w-5 md:h-5" />
              Start Planning Today
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto border border-white/20 text-white hover:bg-white/10 px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2 text-sm md:text-base"
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5" />
              Call Us Now
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Main Component
const EventOrganization = () => {
  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <div className="hidden md:block">
        <EventTypesSection />
      </div>
      <ServicesSection />
      <div className="hidden md:block">
        <ProcessSection />
      </div>
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default EventOrganization;
