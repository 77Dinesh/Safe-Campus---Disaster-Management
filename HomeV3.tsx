import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import CountUp from 'react-countup';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EarthGlobe } from '../components/landing/EarthGlobe';
import { Shield, ArrowRight, Activity, Map, AlertTriangle, ShieldAlert, GraduationCap, Building2, Landmark, PhoneCall, MessageSquare, Play, Twitter, Youtube, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';
import './HomeV3.css';

gsap.registerPlugin(ScrollTrigger);

const revealVariants: any = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  }
};

const containerVariants: any = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

export function HomeV3() {
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const howItWorksContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (howItWorksRef.current && howItWorksContainerRef.current) {
      const container = howItWorksContainerRef.current;
      const scrollWidth = container.scrollWidth - window.innerWidth * 0.7; // 70% width
      
      gsap.to(container, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: howItWorksRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${scrollWidth}`,
        }
      });
    }
  }, []);

  return (
    <div className="home-v3">
      {/* 1. NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-[rgba(13,13,15,0.75)] backdrop-blur-2xl border-b border-[var(--border-subtle)] h-16 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-[var(--amber)] animate-pulse" />
            <span className="font-sans font-medium text-lg text-white">SafeCampus</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm text-[var(--text-secondary)]">
            <a href="#platform" className="nav-link hover:text-white transition-colors">Platform</a>
            <a href="#alerts" className="nav-link hover:text-white transition-colors">Alerts</a>
            <a href="#education" className="nav-link hover:text-white transition-colors">Education</a>
            <a href="#drills" className="nav-link hover:text-white transition-colors">Drills</a>
            <a href="#about" className="nav-link hover:text-white transition-colors">About</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="w-2 h-2 rounded-full bg-[var(--critical)] animate-pulse"></span>
              <span className="mono text-[var(--critical)] text-[11px]">14 ACTIVE</span>
            </div>
            <Link to="/login" className="text-sm font-medium text-[var(--text-secondary)] hover:text-white transition-colors px-4 py-2 border border-[var(--border-default)] rounded-lg">Sign In</Link>
            <Link to="/register" className="text-sm font-medium bg-[var(--amber)] text-[#0D0D0F] hover:bg-[var(--amber-dim)] transition-colors px-4 py-2 rounded-lg flex items-center gap-2 hover:scale-105 active:scale-95">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* 2. HERO */}
      <section className="hero min-h-screen pt-16 flex flex-col justify-center relative overflow-hidden">
        {/* Glow behind earth */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,107,43,0.15)_0%,transparent_70%)] pointer-events-none z-0"></div>

        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center relative z-10">
          {/* Left Content */}
          <motion.div 
            className="w-full lg:w-[55%] pt-20 lg:pt-0"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={revealVariants} className="label text-[var(--text-secondary)] mb-6 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[var(--amber)]" />
              INDIA'S DISASTER INTELLIGENCE PLATFORM
            </motion.div>
            
            <motion.h1 variants={revealVariants} className="display-xl text-white mb-6">
              Protecting Every<br />
              Classroom.<br />
              Every Campus.
            </motion.h1>
            
            <motion.p variants={revealVariants} className="body-lg text-[var(--text-secondary)] max-w-md mb-10">
              Real-time disaster alerts, preparedness training,
              and direct government communication — for every
              school and college across India.
            </motion.p>
            
            <motion.div variants={revealVariants} className="flex flex-wrap items-center gap-4 mb-12">
              <Link to="/map" className="px-8 py-4 bg-[var(--amber)] text-[#0D0D0F] font-medium rounded-xl flex items-center gap-2 hover:bg-[var(--amber-dim)] transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,107,43,0.3)]">
                Explore Live Alerts <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-4 border border-[var(--border-strong)] text-white font-medium rounded-xl flex items-center gap-2 hover:bg-[var(--bg-surface)] transition-all">
                Watch Demo <Play className="w-4 h-4" />
              </button>
            </motion.div>

            <motion.div variants={revealVariants} className="flex items-center gap-4 text-sm text-[var(--text-muted)]">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[var(--bg-void)] bg-[var(--bg-surface)] flex items-center justify-center text-[10px]">🏢</div>
                ))}
              </div>
              <p>Trusted by 1,200+ institutions · 2.4M students protected</p>
            </motion.div>
          </motion.div>

          {/* Right 3D Earth */}
          <motion.div 
            className="w-full lg:w-[45%] h-[50vh] lg:h-[80vh] relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
              <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
              <EarthGlobe />
            </Canvas>
          </motion.div>
        </div>

        {/* Live Ticker */}
        <div className="absolute bottom-0 w-full ticker-container py-3 overflow-hidden">
          <div className="flex whitespace-nowrap animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center gap-8 mx-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--critical)] animate-pulse"></span>
                  <span className="mono text-[var(--critical)] text-xs">LIVE</span>
                </div>
                <span className="text-sm text-[var(--text-primary)]">Cyclone Alert · Coastal Districts · Odisha</span>
                <span className="text-sm text-[var(--text-secondary)] px-4">|</span>
                <span className="text-sm text-[var(--text-primary)]">Flood Warning · 4 Districts · Assam</span>
                <span className="text-sm text-[var(--text-secondary)] px-4">|</span>
                <span className="text-sm text-[var(--text-primary)]">Earthquake Advisory · Himachal Pradesh</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LIVE INTELLIGENCE */}
      <section className="py-24 bg-[var(--bg-deep)] border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
          >
            {/* Left: Alerts */}
            <motion.div variants={revealVariants} className="col-span-1 lg:col-span-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--critical)] animate-pulse"></span>
                  LIVE ALERTS
                </h2>
                <span className="text-xs font-mono text-[var(--text-muted)] border border-[var(--border-subtle)] px-2 py-1 rounded">23 ACTIVE</span>
              </div>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {[
                  { severity: 'CRITICAL', color: 'var(--critical)', title: 'Severe Cyclonic Storm', loc: 'Puri, Odisha', time: '2m ago' },
                  { severity: 'SEVERE', color: 'var(--severe)', title: 'Flash Flood Warning', loc: 'Guwahati, Assam', time: '15m ago' },
                  { severity: 'WARNING', color: 'var(--warning)', title: 'Heavy Rainfall Alert', loc: 'Mumbai, MH', time: '1h ago' },
                  { severity: 'ADVISORY', color: 'var(--advisory)', title: 'Heatwave Advisory', loc: 'Jaipur, RJ', time: '3h ago' },
                ].map((alert, i) => (
                  <div key={i} className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-4 hover:border-[var(--border-strong)] transition-colors hover:-translate-y-0.5" style={{ borderLeft: `3px solid ${alert.color}` }}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-opacity-10" style={{ color: alert.color, backgroundColor: `${alert.color}20` }}>{alert.severity}</span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">{alert.time}</span>
                    </div>
                    <h3 className="font-medium text-sm mb-1">{alert.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)]">{alert.loc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Center: Map Preview */}
            <motion.div variants={revealVariants} className="col-span-1 lg:col-span-5 relative h-[400px] lg:h-auto rounded-xl border border-[var(--border-teal)] overflow-hidden bg-[var(--bg-surface)] flex items-center justify-center">
              {/* Placeholder for Mapbox teaser */}
              <div className="absolute inset-0 opacity-30 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/78.9629,20.5937,4/800x600?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJja3BqY21qcm0wM2VqMnZud3V1Z21qcm0wIn0.example')] bg-cover bg-center"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-deep)] to-transparent"></div>
              <div className="relative z-10 text-center">
                <Map className="w-12 h-12 text-[var(--teal)] mx-auto mb-4 opacity-50" />
                <Link to="/map" className="px-6 py-3 bg-[var(--bg-elevated)] border border-[var(--border-teal)] text-[var(--teal)] rounded-lg text-sm font-medium hover:bg-[var(--teal)] hover:text-[#0D0D0F] transition-colors inline-flex items-center gap-2">
                  View Full Map <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Right: Regional Status */}
            <motion.div variants={revealVariants} className="col-span-1 lg:col-span-3">
              <h2 className="text-lg font-medium mb-6 text-[var(--text-secondary)]">REGIONAL STATUS</h2>
              <div className="space-y-3 mb-8">
                {[
                  { state: 'Odisha', status: '2 alerts', color: 'var(--critical)' },
                  { state: 'Assam', status: '1 alert', color: 'var(--severe)' },
                  { state: 'Maharashtra', status: '1 alert', color: 'var(--warning)' },
                  { state: 'Kerala', status: 'Clear', color: 'var(--safe)' },
                  { state: 'Delhi', status: 'Clear', color: 'var(--safe)' },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
                    <span className="text-sm">{s.state}</span>
                    <span className="text-xs font-mono px-2 py-1 rounded" style={{ color: s.color, backgroundColor: `${s.color}15` }}>{s.status}</span>
                  </div>
                ))}
              </div>

              <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-5">
                <h3 className="text-xs font-mono text-[var(--text-muted)] mb-4">EMERGENCY CONTACTS</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-2 bg-[var(--bg-deep)] rounded border border-[var(--border-subtle)]">
                    <div className="text-lg font-bold text-[var(--amber)]">112</div>
                    <div className="text-[10px] text-[var(--text-secondary)] uppercase">Emergency</div>
                  </div>
                  <div className="text-center p-2 bg-[var(--bg-deep)] rounded border border-[var(--border-subtle)]">
                    <div className="text-lg font-bold text-[var(--amber)]">1078</div>
                    <div className="text-[10px] text-[var(--text-secondary)] uppercase">NDMA</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. STATS BAR */}
      <section className="py-16 border-y border-[var(--border-amber)] bg-gradient-to-br from-[rgba(255,107,43,0.08)] to-[rgba(0,229,204,0.05)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
            {[
              { num: 28000, suffix: '+', label: 'Institutions Protected' },
              { num: 4.2, suffix: ' Crore+', label: 'Students Reached', decimals: 1 },
              { num: 36, suffix: '', label: 'States & UTs Covered' },
              { num: 99.8, suffix: '%', label: 'Alert Uptime (12mo)', decimals: 1 },
            ].map((stat, i) => (
              <div key={i} className="text-center py-4 md:py-0">
                <div className="mono text-4xl md:text-5xl text-[var(--amber)] mb-2">
                  <CountUp end={stat.num} decimals={stat.decimals || 0} duration={2.5} enableScrollSpy scrollSpyOnce />
                  {stat.suffix}
                </div>
                <div className="text-sm text-[var(--text-secondary)] max-w-[150px] mx-auto leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS (Horizontal Scroll) */}
      <section ref={howItWorksRef} className="h-screen bg-[var(--bg-void)] overflow-hidden flex items-center relative">
        <div className="w-[30%] h-full flex flex-col justify-center px-12 border-r border-[var(--border-subtle)] relative z-10 bg-[var(--bg-void)] shrink-0">
          <div className="label text-[var(--text-secondary)] mb-6">HOW IT WORKS</div>
          <h2 className="display-md mb-12">
            From Alert<br />
            to Action —<br />
            in Seconds.
          </h2>
          <div className="space-y-6 relative pl-4 border-l border-[var(--border-subtle)]">
            <div className="relative">
              <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--amber)] border-2 border-[var(--bg-void)]"></div>
              <span className="text-sm font-medium text-white">Real-time Detection</span>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--border-strong)] border-2 border-[var(--bg-void)]"></div>
              <span className="text-sm font-medium text-[var(--text-secondary)]">Instant Distribution</span>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--border-strong)] border-2 border-[var(--bg-void)]"></div>
              <span className="text-sm font-medium text-[var(--text-secondary)]">Institutional Response</span>
            </div>
          </div>
        </div>

        <div ref={howItWorksContainerRef} className="flex gap-8 px-12 h-full items-center shrink-0 w-[70%]">
          {/* Card 1 */}
          <div className="how-card">
            <Activity className="w-12 h-12 text-[var(--amber)] mb-8" />
            <div className="display-lg text-[var(--border-strong)] mb-4">01</div>
            <h3 className="text-2xl font-medium mb-4">Detection in under 60 seconds</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
              NDMA sensors and IMD feeds detect disaster events. SafeCampus picks them up within 60 seconds of issuance.
            </p>
            <div className="h-32 bg-[var(--bg-deep)] rounded-lg border border-[var(--border-subtle)] flex items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 border border-[var(--amber)] rounded-full animate-ping opacity-20"></div>
                <div className="w-8 h-8 border border-[var(--amber)] rounded-full animate-ping opacity-40" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-2 h-2 bg-[var(--amber)] rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="how-card">
            <MessageSquare className="w-12 h-12 text-[var(--teal)] mb-8" />
            <div className="display-lg text-[var(--border-strong)] mb-4">02</div>
            <h3 className="text-2xl font-medium mb-4">Alerts reach every institution</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
              Push notifications, SMS, and in-app alerts reach every registered school and college in affected districts.
            </p>
            <div className="h-32 bg-[var(--bg-deep)] rounded-lg border border-[var(--border-subtle)] flex items-center justify-center relative">
               <div className="flex gap-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded bg-[var(--bg-surface)] border border-[var(--teal)] flex items-center justify-center relative">
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-[var(--critical)] rounded-full border-2 border-[var(--bg-deep)] animate-pulse"></div>
                      <Building2 className="w-5 h-5 text-[var(--text-secondary)]" />
                    </div>
                  ))}
               </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="how-card">
            <ShieldCheck className="w-12 h-12 text-[var(--safe)] mb-8" />
            <div className="display-lg text-[var(--border-strong)] mb-4">03</div>
            <h3 className="text-2xl font-medium mb-4">Protocols activated automatically</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
              Teachers receive drill guides. Admins get compliance checklists. Government gets real-time acknowledgment tracking.
            </p>
            <div className="h-32 bg-[var(--bg-deep)] rounded-lg border border-[var(--border-subtle)] p-4 flex flex-col gap-2">
              <div className="flex items-center gap-3 bg-[var(--bg-surface)] p-2 rounded border border-[var(--safe)]/30">
                <CheckCircle2 className="w-4 h-4 text-[var(--safe)]" />
                <div className="h-2 w-24 bg-[var(--border-strong)] rounded"></div>
              </div>
              <div className="flex items-center gap-3 bg-[var(--bg-surface)] p-2 rounded border border-[var(--border-subtle)]">
                <div className="w-4 h-4 rounded-full border border-[var(--border-strong)]"></div>
                <div className="h-2 w-32 bg-[var(--border-strong)] rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DISASTER MAP PREVIEW */}
      <section className="h-[600px] bg-[var(--bg-deep)] relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-40 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/78.9629,20.5937,4.5/1920x600?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJja3BqY21qcm0wM2VqMnZud3V1Z21qcm0wIn0.example')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-deep)] via-transparent to-[var(--bg-deep)]"></div>
        
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-2 p-1 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-full">
          {['ALL', 'CYCLONE', 'FLOOD', 'EARTHQUAKE', 'FIRE', 'LIGHTNING'].map((pill, i) => (
            <button key={i} className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-colors ${i === 0 ? 'bg-[var(--amber)] text-[#0D0D0F]' : 'text-[var(--text-secondary)] hover:text-white'}`}>
              {pill}
            </button>
          ))}
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10">
          <Link to="/map" className="px-8 py-4 bg-[var(--bg-surface)] border border-[var(--border-teal)] text-[var(--teal)] rounded-xl font-medium hover:bg-[var(--teal)] hover:text-[#0D0D0F] transition-all flex items-center gap-2 shadow-[0_0_30px_rgba(0,229,204,0.15)]">
            Open Full Intelligence Dashboard <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* 7. FEATURES CAROUSEL */}
      <section className="py-32 bg-[var(--bg-void)]">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
          <div className="label text-[var(--text-secondary)] mb-6">PLATFORM FEATURES</div>
          <h2 className="display-lg">Everything a campus<br />needs to stay safe.</h2>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Real-time Disaster Alerts', icon: AlertTriangle, color: 'var(--critical)', desc: 'Receive NDMA/IMD alerts within 60 seconds. Severity-coded, district-specific, and actionable.', stats: '< 60s · 15+ disaster types' },
              { title: 'Live Intelligence Map', icon: Map, color: 'var(--teal)', desc: 'Interactive India disaster map with real-time event markers, state status, and historical overlays.', stats: 'All 36 States · Real-time' },
              { title: 'Govt–Institution Hotline', icon: PhoneCall, color: '#A78BFA', desc: 'Direct encrypted chat between institutions and District/State Disaster Management Authorities.', stats: 'End-to-end encrypted · Instant' },
              { title: 'Drill Scheduler & Compliance', icon: Activity, color: 'var(--warning)', desc: 'Schedule, conduct, and report disaster drills. Auto-calculate compliance scores. Submit evidence.', stats: '90-day cycles · Evidence upload' },
              { title: 'Disaster Education Library', icon: GraduationCap, color: 'var(--safe)', desc: 'Videos, checklists, infographics and guidelines for all 15 disaster types — for students and teachers.', stats: '15 disaster types · 12 languages' },
              { title: 'Preparedness Analytics', icon: Activity, color: 'var(--teal)', desc: 'Track institution scores, drill completion, training progress, and government compliance rates.', stats: 'Real-time · Exportable reports' },
            ].map((feature, i) => (
              <div key={i} className="feature-card group hover:-translate-y-2">
                <feature.icon className="w-10 h-10 mb-6 transition-transform group-hover:scale-110" style={{ color: feature.color }} />
                <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-6">{feature.desc}</p>
                <div className="text-xs font-mono text-[var(--text-muted)] pt-4 border-t border-[var(--border-subtle)]">{feature.stats}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. X FEED */}
      <section className="py-24 bg-[var(--bg-deep)] border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <Twitter className="w-6 h-6 text-[var(--text-primary)]" />
            <div className="label text-[var(--text-secondary)]">LIVE DISASTER INTELLIGENCE</div>
          </div>
          <h2 className="display-md mb-4">What's happening<br />across India — right now.</h2>
          <p className="text-[var(--text-secondary)] mb-12">Verified disaster reports from X/Twitter, IMD, and official sources.</p>

          <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar mb-8">
            {['All', 'NDMA', 'IMD', 'X Feed', 'Telegram'].map((tab, i) => (
              <button key={i} className={`whitespace-nowrap pb-2 border-b-2 font-medium text-sm transition-colors ${i === 0 ? 'border-[var(--amber)] text-white' : 'border-transparent text-[var(--text-secondary)] hover:text-white'}`}>
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 hover:border-[var(--border-default)] transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--bg-deep)] border border-[var(--border-subtle)] flex items-center justify-center">
                      <Shield className="w-5 h-5 text-[var(--amber)]" />
                    </div>
                    <div>
                      <div className="font-medium text-sm flex items-center gap-1">NDMA India <CheckCircle2 className="w-3 h-3 text-[var(--teal)]" /></div>
                      <div className="text-xs text-[var(--text-muted)]">@ndmaindia · 10m</div>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono px-2 py-1 rounded bg-[var(--critical-glow)] text-[var(--critical)]">HIGH</div>
                </div>
                <p className="text-sm leading-relaxed mb-4">
                  #CycloneAlert: Severe cyclonic storm expected to make landfall near Puri coast within 48 hours. Evacuation protocols activated for coastal districts. <span className="text-[var(--teal)]">#Odisha #DisasterManagement</span>
                </p>
                <div className="flex items-center gap-4 text-[var(--text-muted)] pt-4 border-t border-[var(--border-subtle)]">
                  <MessageSquare className="w-4 h-4 hover:text-[var(--amber)] cursor-pointer transition-colors" />
                  <Activity className="w-4 h-4 hover:text-[var(--amber)] cursor-pointer transition-colors" />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <button className="px-6 py-3 border border-[var(--border-strong)] text-white text-sm font-medium rounded-lg hover:bg-[var(--bg-surface)] transition-colors">
              Load 20 more signals
            </button>
          </div>
        </div>
      </section>

      {/* 9. YOUTUBE NEWS */}
      <section className="py-24 bg-[var(--bg-void)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <Youtube className="w-6 h-6 text-[#FF0000]" />
            <div className="label text-[var(--text-secondary)]">LIVE NEWS CHANNELS</div>
          </div>
          <h2 className="display-md mb-12">Stay informed with<br />live disaster coverage.</h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2 custom-scrollbar">
                {['NDMA Official', 'DD News', 'ANI News', 'Republic TV'].map((ch, i) => (
                  <button key={i} className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-colors ${i === 0 ? 'bg-[var(--bg-elevated)] text-white border border-[var(--border-strong)]' : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-white'}`}>
                    {ch}
                  </button>
                ))}
              </div>
              <div className="aspect-video bg-[var(--bg-deep)] border border-[var(--border-teal)] rounded-2xl overflow-hidden relative group">
                <div className="absolute top-4 left-4 bg-[#FF0000] text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 z-10">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span> LIVE
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-16 h-16 text-white opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all cursor-pointer" />
                </div>
                {/* Placeholder for iframe */}
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&q=80')] bg-cover bg-center opacity-40"></div>
              </div>
            </div>
            
            <div className="lg:col-span-5">
              <h3 className="text-lg font-medium mb-6">Recent Updates</h3>
              <div className="space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex gap-4 pb-4 border-b border-[var(--border-subtle)]">
                    <div className="w-12 h-12 rounded bg-[var(--bg-surface)] border border-[var(--border-default)] shrink-0 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-[var(--text-muted)]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium">DD News</span>
                        <span className="text-[10px] text-[var(--text-muted)]">2h ago</span>
                      </div>
                      <h4 className="text-sm font-medium mb-1">NDMA issues new guidelines for school safety drills</h4>
                      <div className="flex gap-2 mt-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">DRILLS</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">POLICY</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-6 text-[var(--teal)] text-sm font-medium hover:underline flex items-center gap-1">
                View all disaster news <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. INSTITUTIONS */}
      <section className="py-24 bg-[var(--bg-deep)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
          <div className="label text-[var(--text-secondary)] mb-4">TRUSTED BY</div>
        </div>
        
        {/* Logo Marquee */}
        <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] opacity-50 hover:opacity-100 transition-opacity mb-24">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="mx-8 text-2xl font-bold font-heading text-[var(--text-muted)]">INSTITUTION {i}</div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-[var(--bg-void)] border border-[var(--border-subtle)] rounded-2xl p-8 relative">
                <div className="text-6xl font-serif text-[var(--amber)] opacity-20 absolute top-4 left-4">"</div>
                <p className="text-lg italic font-serif leading-relaxed mb-8 relative z-10">
                  SafeCampus transformed how we handle emergency drills. The real-time alerts give us precious minutes to secure our students before a disaster strikes.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--bg-surface)] border border-[var(--border-default)]"></div>
                  <div>
                    <div className="font-medium text-sm">Dr. Sharma</div>
                    <div className="text-xs text-[var(--text-muted)]">Principal, Delhi Public School</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. EDUCATION MODULES */}
      <section className="py-32 bg-[var(--bg-void)]">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <div className="label text-[var(--text-secondary)] mb-6">DISASTER PREPAREDNESS LIBRARY</div>
          <h2 className="display-md mb-4">Train for every<br />emergency scenario.</h2>
          <p className="text-[var(--text-secondary)] max-w-xl">15 disaster modules. Videos, checklists, drill guides. Available in 12 Indian languages.</p>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'Cyclone', color: '#818CF8', icon: '🌀' },
              { name: 'Flood', color: '#38BDF8', icon: '🌊' },
              { name: 'Urban Flood', color: '#7DD3FC', icon: '🏙' },
              { name: 'Earthquake', color: '#FB923C', icon: '🌍' },
              { name: 'Tsunami', color: '#34D399', icon: '🌊' },
              { name: 'Landslide', color: '#A3E635', icon: '⛰' },
              { name: 'Avalanche', color: '#E2E8F0', icon: '🏔' },
              { name: 'Lightning', color: '#FDE047', icon: '⚡' },
              { name: 'Heatwave', color: '#F97316', icon: '🌡' },
              { name: 'Cold Wave', color: '#BAE6FD', icon: '❄' },
              { name: 'Drought', color: '#FBBF24', icon: '☀' },
              { name: 'Fire Safety', color: '#F87171', icon: '🔥' },
              { name: 'Home Safety', color: '#6EE7B7', icon: '🏠' },
              { name: 'Prevention', color: '#86EFAC', icon: '🌋' },
              { name: 'Multi-Hazard', color: '#C4B5FD', icon: '🌐' },
            ].map((mod, i) => (
              <div key={i} className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 text-center group hover:border-transparent transition-all cursor-pointer" style={{ '--hover-color': mod.color } as any} onMouseEnter={(e) => e.currentTarget.style.borderColor = mod.color} onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}>
                <div className="text-4xl mb-4 group-hover:-translate-y-2 transition-transform">{mod.icon}</div>
                <h3 className="font-medium text-sm mb-1">{mod.name}</h3>
                <div className="text-xs text-[var(--text-muted)]">4 modules</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CTA */}
      <section className="py-32 bg-[var(--bg-deep)] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(255,107,43,0.1)_0%,transparent_60%)] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="label text-[var(--amber)] mb-6">JOIN SAFECAMPUS</div>
            <h2 className="display-lg mb-6">Protect your campus.<br />Start today.</h2>
            <p className="body-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              Join thousands of institutions across India building real disaster preparedness — not just compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Plan 1 */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-8 hover:border-[var(--border-strong)] transition-colors">
              <h3 className="text-xl font-medium mb-2">School Plan</h3>
              <div className="text-sm text-[var(--text-secondary)] mb-6">Free forever</div>
              <ul className="space-y-4 mb-8 text-sm">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" /> Up to 5 teachers</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" /> Basic alerts</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" /> 3 training modules</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" /> Public alert map</li>
              </ul>
              <button className="w-full py-3 rounded-lg border border-[var(--border-amber)] text-[var(--amber)] font-medium hover:bg-[var(--amber-glow)] transition-colors">Get Started Free</button>
            </div>

            {/* Plan 2 */}
            <div className="bg-[var(--bg-elevated)] border-2 border-[var(--amber)] rounded-2xl p-8 relative transform md:-translate-y-4 shadow-[0_0_40px_rgba(255,107,43,0.1)]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--amber)] text-[#0D0D0F] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">Most Popular</div>
              <h3 className="text-xl font-medium mb-2">Institution Plan</h3>
              <div className="text-sm text-[var(--text-secondary)] mb-6">₹2,999/mo</div>
              <ul className="space-y-4 mb-8 text-sm">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--amber)] shrink-0 mt-0.5" /> Unlimited staff</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--amber)] shrink-0 mt-0.5" /> Full drill management</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--amber)] shrink-0 mt-0.5" /> All 15 disaster modules</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--amber)] shrink-0 mt-0.5" /> Priority govt hotline</li>
              </ul>
              <button className="w-full py-3 rounded-lg bg-[var(--amber)] text-[#0D0D0F] font-medium hover:bg-[var(--amber-dim)] transition-colors">Start 30-day Trial</button>
            </div>

            {/* Plan 3 */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-8 hover:border-[var(--border-strong)] transition-colors">
              <h3 className="text-xl font-medium mb-2">Govt Plan</h3>
              <div className="text-sm text-[var(--text-secondary)] mb-6">Custom pricing</div>
              <ul className="space-y-4 mb-8 text-sm">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--teal)] shrink-0 mt-0.5" /> All features</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--teal)] shrink-0 mt-0.5" /> Custom integration</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--teal)] shrink-0 mt-0.5" /> NDMA/SDMA access</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-[var(--teal)] shrink-0 mt-0.5" /> White-label option</li>
              </ul>
              <button className="w-full py-3 rounded-lg bg-[var(--teal)] text-[#0D0D0F] font-medium hover:bg-[var(--teal-dim)] transition-colors">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* 13. FOOTER */}
      <footer className="bg-[#0A0A0C] border-t border-[var(--border-subtle)] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-[var(--amber)]" />
                <span className="font-sans font-medium text-lg text-white">SafeCampus</span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] max-w-xs">
                Protecting India's future, one campus at a time.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-medium mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">Alerts</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">Disaster Map</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">Education</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">Drills</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">Chat</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">Integration Guide</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">Press Kit</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">NDMA Portal</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">Twitter / X</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-[var(--amber)] transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <p>© 2025 SafeCampus. Built with ❤️ for India's 500M+ students.</p>
            <p>Government of India initiative in partnership with NDMA</p>
            <p>Made in India 🇮🇳</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Missing icon
function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2-1 4-2 7-2 2.5 0 4.5 1 6.5 2a1 1 0 0 1 1 1v7z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
