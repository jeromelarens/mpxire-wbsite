import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Globe,
  Code2,
  TrendingUp,
  Users,
  CheckCircle2,
  Star,
  Quote,
  Play,
  ChevronRight,
  Rocket,
  Target,
  Award
} from "lucide-react";

import heroImg from "../assets/hero.png";
import webImg from "../assets/web.png";
import marketingImg from "../assets/marketing.png";
import growthImg from "../assets/growth.png";

// Animation Components
const FadeIn = ({ children, delay = 0, direction = "up" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const directions = {
    up: { y: 60, x: 0 },
    down: { y: -60, x: 0 },
    left: { x: 60, y: 0 },
    right: { x: -60, y: 0 }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directions[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

const StaggerContainer = ({ children, className }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.15
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
        }
      }}
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Stats data
  const stats = [
    { value: "150+", label: "Projects Delivered", icon: Rocket },
    { value: "98%", label: "Client Satisfaction", icon: Star },
    { value: "50M+", label: "Revenue Generated", icon: TrendingUp },
    { value: "24/7", label: "Expert Support", icon: Shield },
  ];

  // Services data
  const services = [
    {
      icon: Code2,
      image: webImg,
      title: "Premium Web Solutions",
      subtitle: "Development",
      description: "Custom-built digital experiences that captivate audiences and drive conversions. From sleek landing pages to complex web applications.",
      features: ["React & Next.js", "Mobile-First Design", "SEO Optimized", "Lightning Fast"],
      color: "from-violet-500 to-purple-600",
      bgColor: "bg-violet-500/10"
    },
    {
      icon: Target,
      image: marketingImg,
      title: "Growth Marketing",
      subtitle: "Marketing",
      description: "Data-driven strategies that transform visitors into loyal customers. We don't just drive traffic—we drive revenue.",
      features: ["SEO Mastery", "PPC Campaigns", "Content Strategy", "Analytics"],
      color: "from-indigo-500 to-blue-600",
      bgColor: "bg-indigo-500/10"
    },
    {
      icon: TrendingUp,
      image: growthImg,
      title: "Business Scaling",
      subtitle: "Growth",
      description: "Strategic partnership for long-term success. We optimize, automate, and scale your digital operations.",
      features: ["CRO Optimization", "Automation", "Brand Strategy", "Ongoing Support"],
      color: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-500/10"
    }
  ];

  // Trust badges
  const trustBadges = [
    "ISO 27001 Certified",
    "Google Partner",
    "Meta Business Partner",
    "AWS Certified"
  ];

  // Testimonials
  const testimonials = [
    {
      quote: "MPXIRE transformed our online presence completely. Revenue increased by 340% in just 6 months.",
      author: "Sarah Chen",
      role: "CEO, TechVentures Inc.",
      rating: 5
    },
    {
      quote: "The most professional team we've worked with. They understand business, not just code.",
      author: "Michael Roberts",
      role: "Founder, GrowthLabs",
      rating: 5
    }
  ];

  return (
    <main className="w-full overflow-hidden bg-slate-950">
      
      {/* ================= HERO SECTION ================= */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent"></div>
          
          {/* Animated Orbs */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-3xl"
          />
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium text-indigo-300">Trusted by 150+ Businesses Worldwide</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight"
            >
              We Build Digital{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Empires
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-slate-400 leading-relaxed max-w-xl"
            >
              Premium web solutions and growth strategies that transform ambitious businesses into market leaders. No fluff. Just results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-full overflow-hidden shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all hover:scale-105"
              >
                <span className="relative z-10">Start Your Project</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>

              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-slate-800/50 backdrop-blur text-white font-semibold rounded-full border border-slate-700 hover:border-indigo-500/50 hover:bg-slate-800 transition-all"
              >
                <Play className="w-5 h-5 text-indigo-400" />
                <span>View Our Work</span>
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-8 border-t border-slate-800"
            >
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">Certified & Trusted</p>
              <div className="flex flex-wrap gap-4">
                {trustBadges.map((badge, i) => (
                  <span key={i} className="flex items-center gap-2 text-sm text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    {badge}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-30"></div>
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/50 backdrop-blur">
              <img
                src={heroImg}
                alt="Digital Excellence"
                className="w-full h-auto object-cover"
              />
              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute bottom-6 left-6 bg-slate-900/90 backdrop-blur border border-slate-700 rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">+340%</p>
                    <p className="text-xs text-slate-400">Average ROI</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-slate-600 flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="py-20 border-y border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <StaggerItem key={i}>
                <div className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 mb-4 group-hover:scale-110 transition-transform">
                    <stat.icon className="w-8 h-8 text-indigo-400" />
                  </div>
                  <p className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</p>
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-slate-950 to-slate-950"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-semibold mb-6">
              Our Expertise
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              Solutions That{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                Drive Growth
              </span>
            </h2>
            <p className="text-xl text-slate-400">
              End-to-end digital services designed to elevate your brand and maximize revenue.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="group relative h-full bg-slate-900/50 backdrop-blur border border-slate-800 rounded-3xl p-8 hover:border-indigo-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10">
                  {/* Gradient Border Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="relative">
                    {/* Icon & Image */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-16 h-16 rounded-2xl ${service.bgColor} flex items-center justify-center`}>
                        <service.icon className={`w-8 h-8 bg-gradient-to-br ${service.color} bg-clip-text text-transparent`} style={{ color: i === 0 ? '#8b5cf6' : i === 1 ? '#6366f1' : '#a855f7' }} />
                      </div>
                      <img src={service.image} alt={service.title} className="w-20 h-20 object-contain opacity-80 group-hover:scale-110 transition-transform" />
                    </div>

                    {/* Content */}
                    <p className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-2">{service.subtitle}</p>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-3 text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Link 
                      to="/services" 
                      className="inline-flex items-center gap-2 text-indigo-400 font-semibold group-hover:text-indigo-300 transition-colors"
                    >
                      Learn More
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/20 to-slate-950"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            
            {/* Left Content */}
            <FadeIn direction="left">
              <div className="space-y-8">
                <span className="inline-block px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-semibold">
                  Why Industry Leaders Choose Us
                </span>
                
                <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                  Built for Results.{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">
                    Trusted by Giants.
                  </span>
                </h2>
                
                <p className="text-xl text-slate-400 leading-relaxed">
                  We don't just build websites—we build revenue engines. Our data-driven approach ensures every pixel serves your business goals.
                </p>

                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { icon: Zap, title: "Lightning Fast", desc: "Sub-second load times guaranteed" },
                    { icon: Shield, title: "Enterprise Security", desc: "Bank-grade protection" },
                    { icon: Globe, title: "Global Scale", desc: "CDN-powered worldwide reach" },
                    { icon: Award, title: "Award Winning", desc: "Recognized design excellence" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/30 transition-colors">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-indigo-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">{item.title}</h4>
                        <p className="text-sm text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Right Content - Testimonials */}
            <FadeIn direction="right">
              <div className="space-y-6">
                {testimonials.map((testimonial, i) => (
                  <div key={i} className="relative p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700">
                    <Quote className="absolute top-6 right-6 w-10 h-10 text-indigo-500/20" />
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-lg text-slate-300 leading-relaxed mb-6">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        {testimonial.author[0]}
                      </div>
                      <div>
                        <p className="font-bold text-white">{testimonial.author}</p>
                        <p className="text-sm text-slate-400">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* CTA Card */}
                <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
                  <h3 className="text-2xl font-bold mb-3">Ready to Dominate?</h3>
                  <p className="text-indigo-100 mb-6">Join 150+ businesses already growing with MPXIRE.</p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-full font-bold hover:bg-indigo-50 transition-colors"
                  >
                    Get Free Strategy Call
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-slate-950 to-slate-950"></div>
        
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <FadeIn>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block p-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-8"
            >
              <div className="px-6 py-2 rounded-full bg-slate-950">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 font-semibold">
                  Limited Availability • 3 Spots Left This Month
                </span>
              </div>
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
              Your Competitors Are{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Already Here.
              </span>
            </h2>

            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Don't let outdated digital presence cost you market share. Let's build something extraordinary together.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-bold rounded-full overflow-hidden shadow-2xl shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all hover:scale-105"
              >
                <span className="relative z-10">Start Your Transformation</span>
                <ArrowRight className="relative z-10 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>

              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 px-10 py-5 text-white text-lg font-semibold rounded-full border-2 border-slate-700 hover:border-indigo-500/50 hover:bg-slate-900 transition-all"
              >
                View Case Studies
              </Link>
            </div>

            <p className="mt-8 text-slate-500 text-sm">
              100% Satisfaction Guarantee • No Hidden Fees • Cancel Anytime
            </p>
          </FadeIn>
        </div>
      </section>

    </main>
  );
}