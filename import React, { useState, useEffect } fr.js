import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, MapPin, Coffee, Shuffle, VolumeX, CheckCircle, HelpCircle } from 'lucide-react';

// ==========================================
// 1. MAIN PLATFORM CONTAINER & STATE ROUTER
// ==========================================
export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  // Automatically enforce scroll reset to top when changing internal navigation views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const navigate = (viewId) => {
    setCurrentView(viewId);
    setIsMegaMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-brandLight text-brandDark font-sans antialiased flex flex-col justify-between">
      <div>
        {/* GLOBAL NAVIGATION HEADER */}
        <nav className="fixed top-0 w-full z-50 bg-brandDark/95 backdrop-blur-md border-b border-white/5 text-white px-6 lg:px-12 py-4 flex justify-between items-center">
          <div className="font-extrabold text-xl tracking-tight uppercase cursor-pointer" onClick={() => navigate('home')}>
            LINGUAPHILE <span className="text-brandGold font-light">ACADEMIA</span>
          </div>
          
          <div className="hidden lg:flex gap-8 text-[11px] uppercase tracking-widest font-bold items-center">
            <button onClick={() => navigate('home')} className={`hover:text-brandGold transition-colors ${currentView === 'home' ? 'text-brandGold' : ''}`}>Home</button>
            <button onClick={() => navigate('narrative')} className={`hover:text-brandGold transition-colors ${currentView === 'narrative' ? 'text-brandGold' : ''}`}>Our Narrative</button>
            <button onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)} className="hover:text-brandGold flex items-center gap-1 transition-colors uppercase">
              Catalog Framework <ChevronDown className="w-3 h-3 text-brandGold" />
            </button>
            <button onClick={() => navigate('corporate')} className={`hover:text-brandGold transition-colors ${currentView === 'corporate' ? 'text-brandGold' : ''}`}>Enterprise</button>
            <button onClick={() => navigate('hardware')} className={`hover:text-brandGold transition-colors ${currentView === 'hardware' ? 'text-brandGold' : ''}`}>Tech Spec</button>
          </div>

          <div>
            <button onClick={() => navigate('contact')} className="bg-brandGold px-6 py-2.5 text-brandDark text-[11px] font-bold uppercase tracking-wider hover:bg-white transition-all duration-300">
              Access Portal
            </button>
          </div>
        </nav>

        {/* MEGA MENU SYSTEM OVERLAY */}
        {isMegaMenuOpen && (
          <div className="fixed inset-0 z-40 transition-all duration-300">
            <div className="absolute inset-0 bg-brandDark/80 backdrop-blur-sm" onClick={() => setIsMegaMenuOpen(false)}></div>
            <div className="relative bg-brandDark w-full pt-28 pb-12 px-6 lg:px-12 border-b border-white/10">
              <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
                <div>
                  <h4 className="text-brandGold text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-white/5 pb-2">01 - Spaces Framework</h4>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li><button onClick={() => navigate('meeting')} className="hover:text-brandGold transition-colors">Conference Suites</button></li>
                    <li><button onClick={() => navigate('labs')} className="hover:text-brandGold transition-colors">Technical Labs</button></li>
                    <li><button onClick={() => navigate('suites')} className="hover:text-brandGold transition-colors">Private Offices</button></li>
                    <li><button onClick={() => navigate('lounge')} className="hover:text-brandGold transition-colors">Network Lounge</button></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-brandGold text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-white/5 pb-2">02 - User Vectors</h4>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li><button onClick={() => navigate('solo')} className="hover:text-brandGold transition-colors">Contractors</button></li>
                    <li><button onClick={() => navigate('corporate')} className="hover:text-brandGold transition-colors">Enterprise Systems</button></li>
                    <li><button onClick={() => navigate('academic')} className="hover:text-brandGold transition-colors">Instructors</button></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-brandGold text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-white/5 pb-2">03 - Business Mechanics</h4>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li><button onClick={() => navigate('pricing')} className="hover:text-brandGold transition-colors">Financial Tiers</button></li>
                    <li><button onClick={() => navigate('hardware')} className="hover:text-brandGold transition-colors">Infrastructure Spec</button></li>
                    <li><button onClick={() => navigate('governance')} className="hover:text-brandGold transition-colors">Community Rules</button></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-brandGold text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-white/5 pb-2">04 - Operations</h4>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li><button onClick={() => navigate('faq')} className="hover:text-brandGold transition-colors">Help Manual</button></li>
                    <li><button onClick={() => navigate('terms')} className="hover:text-brandGold transition-colors">Regulatory Docs</button></li>
                    <li><button onClick={() => navigate('contact')} className="text-brandGold font-bold hover:text-white transition-colors">Physical Interface</button></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ROUTING CONTROLLER VIEW RENDERER */}
        <main className="pt-20">
          {currentView === 'home' && <HomeView navigate={navigate} />}
          {currentView === 'narrative' && <NarrativeView />}
          {currentView === 'meeting' && <MeetingView />}
          {currentView === 'labs' && <LabsView />}
          {currentView === 'suites' && <SuitesView />}
          {currentView === 'lounge' && <LoungeView />}
          {currentView === 'solo' && <SoloView />}
          {currentView === 'corporate' && <CorporateView />}
          {currentView === 'academic' && <AcademicView />}
          {currentView === 'pricing' && <PricingView />}
          {currentView === 'hardware' && <HardwareView />}
          {currentView === 'governance' && <GovernanceView />}
          {currentView === 'faq' && <FaqView />}
          {currentView === 'terms' && <TermsView />}
          {currentView === 'contact' && <ContactView />}
        </main>
      </div>

      {/* FIXED PLATFORM FOOTER WRAPPERS */}
      <div>
        <FinancialCalculator />
        <FooterComponent navigate={navigate} />
      </div>
    </div>
  );
}

// ==========================================
// 2. MODULAR COMPONENT VIEWS (15 SECTIONS)
// ==========================================

// SECTION 1: HOME/HERO COMPONENT
function HomeView({ navigate }) {
  return (
    <section className="h-[85vh] bg-brandDark text-white relative flex items-center px-6 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 opacity-25 filter grayscale contrast-125 mix-blend-luminosity">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Enterprise Workspace Architecture" />
      </div>
      <div className="relative z-10 max-w-5xl w-full">
        <span className="text-brandGold font-bold uppercase tracking-[0.3em] text-[11px] mb-4 block">Premium Operational Workspace Infrastructure</span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase mb-6 leading-none">
          ENVIRONMENTS <br/>ENGINEERED FOR <span className="text-brandGold font-serif italic font-normal lowercase tracking-normal">clarity.</span>
        </h1>
        <div className="flex flex-wrap gap-4 pt-4">
          <button onClick={() => navigate('meeting')} className="bg-brandGold text-brandDark px-8 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300">Explore Environments</button>
          <button onClick={() => navigate('pricing')} className="border border-white/20 text-white px-8 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-brandGold hover:text-brandDark hover:border-brandGold transition-colors duration-300">Financial Tiers</button>
        </div>
      </div>
    </section>
  );
}

// SECTION 2: OUR NARRATIVE COMPONENT
function NarrativeView() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block">01 // Architectural Vision</span>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-brandDark uppercase">Ergonomics Against Friction.</h2>
          <p className="text-brandDark/70 text-sm leading-relaxed">Linguaphile Academia & CoSpace was established to solve a persistent workspace issue: the continuous degradation of cognitive focus caused by external noise and unreliable power grids.</p>
          <p className="text-brandDark/70 text-sm leading-relaxed">Our facility combines high-end commercial physical elements with continuous backup power matrices to give you an uncompromised professional experience.</p>
        </div>
        <div className="lg:col-span-7">
          <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80" className="w-full object-cover filter grayscale contrast-115 shadow-xl border border-brandDark/5" alt="Premium interior layout view" />
        </div>
      </div>
    </section>
  );
}

// SECTION 3: CONFERENCE SUITES COMPONENT
function MeetingView() {
  const suites = [
    { name: "The Central Matrix Suite", cap: "14 Operators", rate: "PKR 1,500 / Hour Base", use: "Corporate boards, sync setups, strategy displays.", img: "https://images.unsplash.com/photo-1517502884422-41eaadeff171?auto=format&fit=crop&q=80" },
    { name: "The Synchronous Cell", cap: "6 Operators", rate: "PKR 1,000 / Hour Base", use: "Asymmetric team meetings and client reviews.", img: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80" }
  ];

  return (
    <section className="py-24 bg-brandDark text-white px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block mb-2">Structural Units</span>
        <h2 className="text-4xl font-extrabold tracking-tight uppercase mb-12">Conference & Meeting Suites.</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {suites.map((suite, idx) => (
            <div key={idx} className="border border-white/5 bg-brandAccent p-6 flex flex-col justify-between">
              <div>
                <div className="aspect-video mb-4 overflow-hidden">
                  <img src={suite.img} className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-500" alt={suite.name} />
                </div>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl font-bold uppercase tracking-tight">{suite.name}</h3>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 uppercase tracking-wider text-brandGold font-bold">{suite.cap}</span>
                </div>
                <p className="text-white/60 text-xs leading-relaxed mb-6">{suite.use}</p>
              </div>
              <div className="text-brandGold font-bold text-xs uppercase tracking-wider border-t border-white/5 pt-4">
                {suite.rate}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// SECTION 4: TECHNICAL LABS COMPONENT
function LabsView() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block">Ecosystem Unit B</span>
          <h2 className="text-4xl font-extrabold text-brandDark uppercase">Computational Laboratories.</h2>
          <p className="text-brandDark/70 text-sm leading-relaxed">High-density processing environments engineered specifically for corporate training models, academic test sessions, and heavy software development deployments.</p>
          <div className="grid grid-cols-2 gap-4 pt-4 text-xs font-bold uppercase tracking-wider text-brandDark/80">
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brandGold" /> Isolated Data Subnets</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brandGold" /> High-Lumen Balanced Lighting</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brandGold" /> Auxiliary Cooling Core</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brandGold" /> 40 Dedicated Stations</div>
          </div>
        </div>
        <div>
          <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80" className="w-full object-cover filter grayscale contrast-120" alt="Technical lab terminal layout" />
        </div>
      </div>
    </section>
  );
}

// SECTION 5: PRIVATE SUITES COMPONENT
function SuitesView() {
  return (
    <section className="py-24 bg-white border-y border-brandDark/5 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block mb-2">Dedicated Footprints</span>
        <h2 className="text-4xl font-extrabold uppercase mb-12">Executive Workspace Enclaves.</h2>
        <div className="grid md:grid-cols-2 gap-8 text-left">
          <div className="p-8 border border-brandDark/10 bg-brandLight space-y-4">
            <h3 className="text-xl font-bold uppercase tracking-tight">The Principal Suite</h3>
            <p className="text-xs text-brandDark/60 leading-relaxed">An independent single-operator enclave configured with ergonomic seating, isolated noise padding, and secure localized storage hardware.</p>
            <div className="text-lg font-bold text-brandDark pt-4 border-t border-brandDark/10">PKR 25,000 <span className="text-xs text-brandDark/40 font-normal">/ Month</span></div>
          </div>
          <div className="p-8 border border-brandDark/10 bg-brandLight space-y-4">
            <h3 className="text-xl font-bold uppercase tracking-tight">Team Quadrant Enclave</h3>
            <p className="text-xs text-brandDark/60 leading-relaxed">Integrated locked office layouts sized precisely for 4 to 6 core personnel. Complete with custom private whiteboards and local subnet infrastructure.</p>
            <div className="text-lg font-bold text-brandDark pt-4 border-t border-brandDark/10">PKR 65,000 <span className="text-xs text-brandDark/40 font-normal">/ Month</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// SECTION 6: NETWORK LOUNGE COMPONENT
function LoungeView() {
  return (
    <section className="py-24 max-w-5xl mx-auto px-6 text-center space-y-6">
      <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block">Asynchronous Spaces</span>
      <h2 className="text-4xl font-extrabold uppercase tracking-tight text-brandDark">The Intermission Infrastructure.</h2>
      <p className="text-brandDark/60 max-w-xl mx-auto text-sm leading-relaxed">The central cross-functional hub where operators pause, sync, and recalibrate safely. Features premium espresso hardware, filtered water matrices, and open hot-desking options.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-8">
        <div className="p-4 bg-white border border-brandDark/5"><Coffee className="w-5 h-5 mx-auto text-brandGold mb-2" /><span className="text-[10px] font-bold uppercase tracking-wider">Espresso Node</span></div>
        <div className="p-4 bg-white border border-brandDark/5"><Shuffle className="w-5 h-5 mx-auto text-brandGold mb-2" /><span className="text-[10px] font-bold uppercase tracking-wider">Dynamic Exchange</span></div>
        <div className="p-4 bg-white border border-brandDark/5"><VolumeX className="w-5 h-5 mx-auto text-brandGold mb-2" /><span className="text-[10px] font-bold uppercase tracking-wider">Acoustic Shielding</span></div>
        <div className="p-4 bg-white border border-brandDark/5"><CheckCircle className="w-5 h-5 mx-auto text-brandGold mb-2" /><span className="text-[10px] font-bold uppercase tracking-wider">Filtered Air Core</span></div>
      </div>
    </section>
  );
}

// SECTION 7: SOLO CONTRACTORS COMPONENT
function SoloView() {
  return (
    <section className="py-24 bg-brandDark text-white px-6 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-6">
        <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block">User Profile Matrix // 01</span>
        <h2 className="text-4xl font-extrabold uppercase tracking-tight">Solo Operators & Freelancers.</h2>
        <p className="text-white/70 text-sm leading-relaxed">Operating independently requires institutional-grade stability with maximum network up-time guarantees. Our hot-desk access gives single operators access to corporate-grade amenities without heavy commercial lease structures.</p>
        <ul className="space-y-2 text-xs text-white/60">
          <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-brandGold rounded-full"></span> Immediate secure guest network keys on sign-in</li>
          <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-brandGold rounded-full"></span> Shared access allocations across common infrastructure nodes</li>
        </ul>
      </div>
    </section>
  );
}

// SECTION 8: ENTERPRISE PLATFORMS COMPONENT
function CorporateView() {
  return (
    <section className="py-24 bg-white px-6 lg:px-12">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block">User Profile Matrix // 02</span>
        <h2 className="text-4xl font-extrabold uppercase text-brandDark">Corporate Product Deployments.</h2>
        <p className="text-brandDark/70 text-sm max-w-2xl mx-auto leading-relaxed">Remove the capital burden of long-term commercial lease agreements and facility configuration overheads. We provide remote technology teams with a fully maintained physical environment.</p>
        <div className="border border-brandDark/10 p-6 bg-brandLight text-left inline-block max-w-md mx-auto">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brandGold block mb-1">Custom Corporate Agreements</span>
          <p className="text-xs text-brandDark/60 leading-relaxed">Need custom networking, localized firewall hardware, or dedicated space boundaries? Contact our team directly.</p>
        </div>
      </div>
    </section>
  );
}

// SECTION 9: ACADEMIC INSTRUCTORS COMPONENT
function AcademicView() {
  return (
    <section className="py-24 bg-brandLight border-t border-brandDark/5 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-6">
        <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block">User Profile Matrix // 03</span>
        <h2 className="text-4xl font-extrabold uppercase text-brandDark">Built for Structured Knowledge Delivery.</h2>
        <p className="text-brandDark/70 text-sm leading-relaxed">Academic instructors, language training leads, and technical seminar directors need highly reliable presentation setups. We offer high-definition projection modules alongside quiet acoustic properties to ensure zero distractions during instruction sessions.</p>
      </div>
    </section>
  );
}

// SECTION 10: FINANCIAL TIERS COMPONENT
function PricingView() {
  const tiers = [
    { name: "Flex Access Node", price: "PKR 12,000", period: "Month", desc: "Open shared desk access within general network lounge maps. Essential backup systems included." },
    { name: "Resident Operator", price: "PKR 18,000", period: "Month", desc: "A assigned workspace position complete with physical file storage hardware and full network profile allocations." },
    { name: "Principal Enclave", price: "PKR 25,000", period: "Month", desc: "Private locked office infrastructure offering optimal acoustic properties and private physical space control." }
  ];

  return (
    <section className="py-24 bg-brandDark text-white px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block mb-2">Clear Commitment Matrix</span>
          <h2 className="text-4xl font-extrabold uppercase">Operational Allocation Tiers.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <div key={idx} className="bg-brandAccent border border-white/5 p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold uppercase text-white mb-2">{tier.name}</h3>
                <p className="text-white/50 text-xs leading-relaxed mb-6">{tier.desc}</p>
              </div>
              <div>
                <div className="text-3xl font-black text-brandGold border-t border-white/5 pt-4">
                  {tier.price} <span className="text-xs text-white/40 font-normal">/ {tier.period}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// SECTION 11: INFRASTRUCTURE SLA COMPONENT
function HardwareView() {
  return (
    <section className="py-24 bg-white px-6 lg:px-12">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block mb-2">Engineering Specs</span>
          <h2 className="text-4xl font-extrabold uppercase text-brandDark">Zero-Friction Uptime SLA.</h2>
          <p className="text-brandDark/70 text-sm leading-relaxed mb-4">We configure our facility infrastructure using solid enterprise rules to guarantee your team never deals with dropped connections or power blackouts.</p>
          <div className="space-y-3">
            <div className="p-3 bg-brandLight border-l-2 border-brandGold text-xs"><strong className="uppercase block mb-1">Dual Backup Energy Rails</strong> Hybrid multi-tier generator matrices coupled with fast-switching local inverter arrays keep power running seamlessly.</div>
            <div className="p-3 bg-brandLight border-l-2 border-brandGold text-xs"><strong className="uppercase block mb-1">Fiber Core Routing</strong> Managed firewalls paired with distinct structural network subnets ensure optimal data transfer speeds.</div>
          </div>
        </div>
        <div className="bg-brandDark p-8 text-white border border-brandDark/5">
          <h3 className="text-xs font-bold uppercase text-brandGold tracking-wider mb-4">// System Performance Parameters</h3>
          <div className="space-y-4 font-mono text-[11px]">
            <div className="flex justify-between border-b border-white/5 pb-2"><span>Grid Availability SLA:</span><span className="text-brandGold">99.98%</span></div>
            <div className="flex justify-between border-b border-white/5 pb-2"><span>Network Gateway Redundancy:</span><span className="text-brandGold">Active/Active</span></div>
            <div className="flex justify-between border-b border-white/5 pb-2"><span>Acoustic Ambient Ceiling:</span><span className="text-brandGold">&lt; 42 dB</span></div>
            <div className="flex justify-between pb-2"><span>Secondary Load Transfer:</span><span className="text-brandGold">&lt; 12ms</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// SECTION 12: COMMUNITY RULES GOVERNANCE COMPONENT
function GovernanceView() {
  return (
    <section className="py-24 bg-brandLight border-y border-brandDark/5 px-6 text-center">
      <div className="max-w-2xl mx-auto space-y-6">
        <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block">Operational Balance Docs</span>
        <h2 className="text-4xl font-extrabold uppercase text-brandDark">The Focus Framework.</h2>
        <p className="text-brandDark/70 text-sm leading-relaxed">To preserve premium cognitive clarity for all resident operators, our facilities strictly enforce basic communal operational rules. All phone communications or collaborative design interactions must occur within dedicated conversation pods or reserved meeting suites.</p>
        <div className="text-[11px] font-bold uppercase tracking-widest text-brandGold bg-brandDark text-white inline-block px-4 py-2">
          Strictly Enforced Quiet Core Zones
        </div>
      </div>
    </section>
  );
}

// SECTION 13: HELP MANUAL FAQ COMPONENT
function FaqView() {
  const faqs = [
    { q: "How does the auxiliary energy core function during regional grid drops?", a: "Our facility utilizes a fast inverter layout that catches load shifts within 12 milliseconds, allowing server frameworks and workstations to remain active without reboots while main generators stabilize." },
    { q: "Can we configure dedicated static public IPs for corporate setups?", a: "Yes. In corporate quadrant agreements, our networks can allocate isolated, dedicated static IP routings via our enterprise backbone infrastructure." },
    { q: "What parameters govern the operational hour boundaries?", a: "General members retain active access from 08:00 to 22:00. Dedicated office enclaves maintain 24/7 facility access privileges through biometric entry vectors." }
  ];

  return (
    <section className="py-24 max-w-4xl mx-auto px-6 lg:px-12">
      <h2 className="text-4xl font-extrabold text-center uppercase mb-12 text-brandDark">Operational Matrix Help Manual.</h2>
      <div className="space-y-6">
        {faqs.map((faq, idx) => (
          <div key={idx} className="p-6 bg-white border border-brandDark/10">
            <h3 className="font-bold text-sm uppercase text-brandDark mb-2 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-brandGold shrink-0" /> {faq.q}
            </h3>
            <p className="text-brandDark/70 text-xs leading-relaxed pl-6">{faq.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// SECTION 14: REGULATORY BOUNDS & TERMS COMPONENT
function TermsView() {
  return (
    <section className="py-24 max-w-3xl mx-auto px-6 text-xs text-brandDark/60 space-y-4">
      <h2 className="text-3xl font-extrabold text-brandDark uppercase mb-6">Terms &amp; Operational Bounds</h2>
      <p className="leading-relaxed">By entering the property lines of Linguaphile Academia or utilizing shared data nodes, you agree to comply with campus focus principles. Unregulated loudspeaker use or malicious networking behavior is ground for instant account termination.</p>
      <p className="leading-relaxed">Billing actions follow an advance-collection schedule processing on the 1st day of every service cycle. Cancellation notifications require a written 30-day notice submitted directly to campus management platforms.</p>
    </section>
  );
}

// SECTION 15: PHYSICAL INTERFACE & MAP COMPONENT
function ContactView() {
  return (
    <section className="py-24 bg-brandLight border-t border-brandDark/5 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="text-brandGold font-bold uppercase tracking-widest text-[11px] block mb-2">Physical Point of Interface</span>
            <h2 className="text-4xl font-extrabold uppercase text-brandDark">Campus Access Matrix.</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-brandGold mt-1 shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold text-brandDark/40">Voice Communication Node</p>
                <p className="text-2xl font-bold tracking-tight text-brandDark">03453141963</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-brandGold mt-1 shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold text-brandDark/40">Geographical Ground Anchor</p>
                <p className="text-sm font-medium text-brandDark/80 leading-relaxed">
                  Linguaphile Academia Campus, Model Colony, Malir, Karachi, Pakistan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* EMBEDDED GEOGRAPHIC EMBED INFRASTRUCTURE */}
        <div className="lg:col-span-7 h-[450px] bg-brandDark border border-brandDark/10 shadow-lg">
          <iframe 
            className="w-full h-full filter grayscale opacity-80 contrast-125 mix-blend-luminosity"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.136270535263!2d67.1956102!3d24.927402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb339efabcc41bb%3A0xcb1b59f71c479bf7!2sLinguaphile%20Academia!5e0!3m2!1sen!2spk!4v1715873000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 3. PERSISTENT GLOBAL SYSTEM COMPONENTS
// ==========================================

// REUSABLE BUSINESS MECHANIC: REAL-TIME INVESTMENT VALUE ESTIMATOR
function FinancialCalculator() {
  const [assetCost, setAssetCost] = useState(1500);
  const [multiplier, setMultiplier] = useState(1);

  return (
    <section className="bg-brandLight border-t border-brandDark/10 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white p-8 border border-brandDark/5 shadow-md">
        <div className="mb-6">
          <h3 className="text-xl font-extrabold uppercase text-brandDark">Real-Time Allocation Estimator</h3>
          <p className="text-xs text-brandDark/50">Determine target utility expenditures across core spatial resources.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-[10px] uppercase font-bold text-brandGold mb-1.5 tracking-wider">Target Asset Class</label>
            <select 
              value={assetCost} 
              onChange={(e) => setAssetCost(Number(e.target.value))} 
              className="w-full border-b border-brandDark/10 py-2 text-xs font-bold outline-none bg-transparent text-brandDark cursor-pointer"
            >
              <option value="1500">Conference Suite (PKR 1,500 / Hour)</option>
              <option value="1000">Strategy Node (PKR 1,000 / Hour)</option>
              <option value="25000">Principal Suite (PKR 25,000 / Month)</option>
              <option value="65000">Team Quadrant Enclave (PKR 65,000 / Month)</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] uppercase font-bold text-brandGold mb-1.5 tracking-wider">Duration Units</label>
            <input 
              type="number" 
              value={multiplier} 
              min="1" 
              onChange={(e) => setMultiplier(Math.max(1, Number(e.target.value)))} 
              className="w-full border-b border-brandDark/10 py-2 text-xs font-bold outline-none text-brandDark" 
            />
          </div>
        </div>
        <div className="bg-brandDark p-4 text-center text-white">
          <span className="text-[9px] uppercase tracking-widest block text-white/40 mb-1">Total Operational Investment</span>
          <p className="text-brandGold text-2xl font-black tracking-tight">PKR {(assetCost * multiplier).toLocaleString('en-PK')}</p>
        </div>
      </div>
    </section>
  );
}

// PERSISTENT PLATFORM FOOTER
function FooterComponent({ navigate }) {
  return (
    <footer className="bg-brandDark text-white p-12 text-center border-t border-white/5 text-xs">
      <div className="max-w-7xl mx-auto space-y-6">
        <p className="text-brandGold font-bold tracking-[0.2em] uppercase">LINGUAPHILE ACADEMIA OPERATIONAL NETWORK</p>
        <div className="flex flex-wrap justify-center gap-6 text-[10px] text-white/40 uppercase font-bold">
          <button onClick={() => navigate('home')} className="hover:text-white transition-colors">Home</button>
          <button onClick={() => navigate('narrative')} className="hover:text-white transition-colors">Our Narrative</button>
          <button onClick={() => navigate('pricing')} className="hover:text-white transition-colors">Pricing</button>
          <button onClick={() => navigate('hardware')} className="hover:text-white transition-colors">Infrastructure</button>
          <button onClick={() => navigate('terms')} className="hover:text-white transition-colors">Terms</button>
          <button onClick={() => navigate('contact')} className="hover:text-white transition-colors">Contact</button>
        </div>
        <div className="h-px bg-white/5 max-w-md mx-auto"></div>
        <p className="text-[9px] text-white/20 tracking-wider">&copy; 2026 LINGUAPHILE ACADEMIA. ALL OPERATIONAL RIGHTS SECURED.</p>
      </div>
    </footer>
  );
}