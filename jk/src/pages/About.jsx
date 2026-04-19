import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Shield,
  Zap,
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Quote,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Lock,
  MessageCircle
} from "lucide-react";

import team1 from "../assets/team1.png";
import team2 from "../assets/team2.png";
import team3 from "../assets/team3.png";
import aboutImg from "../assets/about-illustration.png";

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

export default function About() {
  const [activeTeam, setActiveTeam] = useState(null);
  const heroRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const team = [
    {
      name: "Munish Kumar",
      role: "Founder & CEO",
      title: "Visionary Technologist",
      img: team2,
      whatsapp: "https://wa.me/919361224959",
      about: "Architect of digital transformation. Munish engineers scalable systems that power business growth, turning complex challenges into competitive advantages.",
      expertise: ["System Architecture", "Full-Stack Development", "Technical Strategy"],
      achievements: ["50+ Projects Delivered", "Ex-Google Developer"],
      color: "from-violet-500 to-purple-600",
      bgColor: "bg-violet-500/10",
      borderColor: "border-violet-500/30"
    },
    {
      name: "Prabhakaran",
      role: "Co-Founder & CTO",
      title: "Security Architect",
      img: team1,
      whatsapp: "https://wa.me/918248512252",
      about: "Guardian of digital assets. Prabhakaran fortifies enterprise systems against evolving threats, ensuring bulletproof security for mission-critical operations.",
      expertise: ["Cybersecurity", "Penetration Testing", "Compliance"],
      achievements: ["CISSP Certified", "100+ Systems Secured"],
      color: "from-indigo-500 to-blue-600",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-500/30"
    },
    {
      name: "Mahendran",
      role: "Co-Founder & CDO",
      title: "Growth Strategist",
      img: team3,
      whatsapp: "https://wa.me/918015471834",
      about: "Data-driven growth expert. Mahendran transforms raw analytics into revenue engines, helping businesses outmaneuver competition through intelligent insights.",
      expertise: ["Data Analytics", "Growth Hacking", "Business Intelligence"],
      achievements: ["$10M+ Revenue Generated", "Analytics Expert"],
      color: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30"
    }
  ];

  const values = [
    {
      icon: Target,
      title: "Precision Engineering",
      description: "Every line of code, every strategy, every design decision is crafted for maximum impact. We don't ship mediocrity.",
      color: "from-violet-400 to-purple-500"
    },
    {
      icon: Shield,
      title: "Uncompromising Security",
      description: "Enterprise-grade protection built into every solution. Your data security is our highest priority from day one.",
      color: "from-indigo-400 to-blue-500"
    },
    {
      icon: Zap,
      title: "Performance First",
      description: "Lightning-fast load times, seamless scalability, and optimized systems that grow with your business.",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: Globe,
      title: "Global Scale",
      description: "Built for worldwide reach from day one. Multi-region deployment, CDN optimization, and 99.9% uptime guarantee.",
      color: "from-blue-400 to-indigo-500"
    }
  ];

  const milestones = [
    { year: "2021", title: "Founded", desc: "MPXIRE established with vision" },
    { year: "2022", title: "First 50 Clients", desc: "Rapid growth and recognition" },
    { year: "2023", title: "Global Expansion", desc: "International client base" },
    { year: "2024", title: "Industry Leader", desc: "Award-winning solutions" }
  ];

  return (
    <main className="w-full overflow-hidden bg-slate-950 text-slate-200">
      
      {/* ================= HERO SECTION ================= */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-slate-950 to-slate-950"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
          
          {/* Animated Orbs */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-3xl"
          />
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:60px_60px]"></div>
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
              <span className="text-sm font-medium text-indigo-300">Engineering Excellence Since 2021</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight"
            >
              We Build{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Digital Empires
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-slate-400 leading-relaxed max-w-xl"
            >
              MPXIRE is not another agency. We are technical architects who engineer high-performance systems, fortify digital assets, and drive explosive growth for businesses that refuse to settle.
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
                <span>View Our Work</span>
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-6 pt-8 border-t border-slate-800"
            >
              {[
                { icon: CheckCircle2, text: "Enterprise Security" },
                { icon: TrendingUp, text: "Proven ROI" },
                { icon: Lock, text: "NDA Protected" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-400">
                  <item.icon className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Image & Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-20"></div>
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/50 backdrop-blur">
              <img
                src={aboutImg}
                alt="MPXIRE Team"
                className="w-full h-auto object-cover"
              />
              
              {/* Floating Stats Cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute top-6 left-6 bg-slate-900/90 backdrop-blur border border-slate-700 rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">150+</p>
                    <p className="text-xs text-slate-400">Clients Worldwide</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute bottom-6 right-6 bg-slate-900/90 backdrop-blur border border-slate-700 rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">98%</p>
                    <p className="text-xs text-slate-400">Success Rate</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= MILESTONES ================= */}
      <section className="py-20 border-y border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {milestones.map((milestone, i) => (
              <StaggerItem key={i}>
                <div className="text-center group">
                  <p className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
                    {milestone.year}
                  </p>
                  <p className="text-white font-semibold mb-1">{milestone.title}</p>
                  <p className="text-slate-500 text-sm">{milestone.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ================= VALUES SECTION ================= */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-slate-950 to-slate-950"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-semibold mb-6">
              Our DNA
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              Built Different.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                Built Better.
              </span>
            </h2>
            <p className="text-xl text-slate-400">
              The principles that drive every decision we make and every solution we deliver.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="group h-full bg-slate-900/50 backdrop-blur border border-slate-800 rounded-2xl p-8 hover:border-indigo-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TEAM SECTION ================= */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/20 to-slate-950"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-semibold mb-6">
              The Architects
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              Elite Minds.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                Proven Results.
              </span>
            </h2>
            <p className="text-xl text-slate-400">
              Three specialists. One mission: Engineering your digital dominance through technical mastery.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className={`group relative bg-slate-900/50 backdrop-blur border ${member.borderColor} rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10`}
                >
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  <div className="relative p-8">
                    {/* Header with Image */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="relative">
                        <div className={`absolute -inset-2 bg-gradient-to-br ${member.color} rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                        <img
                          src={member.img}
                          alt={member.name}
                          className="relative w-24 h-24 rounded-full object-cover border-2 border-slate-700 group-hover:border-white/20 transition-colors"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center`}>
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      
                      {/* Achievements */}
                      <div className="text-right space-y-1">
                        {member.achievements.map((ach, j) => (
                          <span key={j} className="block text-xs font-medium text-slate-500 bg-slate-800/50 px-3 py-1 rounded-full">
                            {ach}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Info */}
                    <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                    <p className={`text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r ${member.color} mb-1`}>
                      {member.role}
                    </p>
                    <p className="text-slate-500 text-sm mb-4">{member.title}</p>

                    {/* About */}
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {member.about}
                    </p>

                    {/* Expertise Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {member.expertise.map((skill, idx) => (
                        <span key={idx} className={`px-3 py-1 ${member.bgColor} text-slate-300 rounded-full text-xs font-medium border ${member.borderColor}`}>
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <a
                        href={member.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Connect
                      </a>
                      <button
                        onClick={() => setActiveTeam(activeTeam === i ? null : i)}
                        className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-xl transition-colors"
                      >
                        {activeTeam === i ? "Less" : "More"}
                      </button>
                    </div>

                    {/* Expanded Content */}
                    <motion.div
                      initial={false}
                      animate={{ height: activeTeam === i ? "auto" : 0, opacity: activeTeam === i ? 1 : 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 mt-6 border-t border-slate-800">
                        <p className="text-slate-400 text-sm">
                          {member.about} With expertise in {member.expertise.join(", ")}, {member.name.split(" ")[0]} has been instrumental in delivering {member.achievements[0].toLowerCase()} for our clients.
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL ================= */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-slate-950 to-slate-950"></div>
        
        <div className="relative max-w-5xl mx-auto px-6">
          <FadeIn>
            <div className="relative p-12 md:p-16 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700">
              <Quote className="absolute top-8 left-8 w-16 h-16 text-indigo-500/20" />
              
              <div className="relative z-10 text-center">
                <p className="text-2xl md:text-4xl font-medium text-white leading-relaxed mb-8">
                  "MPXIRE transformed our digital presence completely. Revenue increased by{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 font-bold">
                    340% in just 6 months
                  </span>
                  . Their technical expertise is unmatched."
                </p>
                
                <div className="flex items-center justify-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                    S
                  </div>
                  <div className="text-left">
                    <p className="text-white font-bold">Sarah Chen</p>
                    <p className="text-slate-400 text-sm">CEO, TechVentures Inc.</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950"></div>
        
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <FadeIn>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-block p-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-8"
            >
              <div className="px-6 py-2 rounded-full bg-slate-950">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 font-semibold">
                  Limited Availability • 3 Project Slots Left
                </span>
              </div>
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
              Stop Competing.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Start Dominating.
              </span>
            </h2>

            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Your competitors are already investing in digital transformation. The question is: will you lead the market or chase it?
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
              Free consultation • No commitment • Response within 24 hours
            </p>
          </FadeIn>
        </div>
      </section>

    </main>
  );
}