"use client";
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { Leaf, ShieldCheck, MapPin, Scan, Coins, ArrowRight, Fingerprint, Lock, EyeOff, UserX, Building, AlertTriangle } from 'lucide-react';
import styles from './page.module.css';

// Custom Animated Components
import MagneticButton from '../components/MagneticButton';
import StaggeredText from '../components/StaggeredText';
import ParallaxImage from '../components/ParallaxImage';

export default function LandingPage() {
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const stagger: Variants = {
    visible: { transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <Leaf className={styles.logoIcon} />
          <span>KlinOnChain</span>
        </div>
        <MagneticButton>
          <Link href="/app" className={styles.navCta}>
            Launch dApp Prototype
          </Link>
        </MagneticButton>
      </nav>

      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <motion.div initial="hidden" animate="visible" variants={stagger} className={styles.heroContent}>
          <motion.div variants={fadeInUp} className={styles.badge}>
            <span className={styles.badgePulse}></span>
            Powered by Solana
          </motion.div>
          <h1 className={styles.heroTitle}>
            <StaggeredText text="Cleaning Communities." />
            <br/>
            <span className={styles.highlightPrimary}>
              <StaggeredText text="Recording Truth. On-Chain." delay={0.3} />
            </span>
          </h1>
          <motion.p variants={fadeInUp} className={styles.heroSubtitle}>
            Track. Reward. Transform. Nigeria's first blockchain-powered community cleanliness platform.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <MagneticButton>
              <Link href="/app" className={styles.heroCta}>
                Launch dApp Prototype
                <ArrowRight size={20} />
              </Link>
            </MagneticButton>
          </motion.div>
        </motion.div>
      </header>

      {/* Origin Story: The Lagos Crisis */}
      <section className={styles.sectionAlt}>
        <div className={styles.sectionInner}>
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
            className={styles.sectionHeader}
          >
            <h2><StaggeredText text="The Lagos Reality: A City Choking on Its Own Hustle." /></h2>
          </motion.div>

          <motion.div 
            className={styles.originGrid}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}
          >
            <div className={styles.originText}>
              <motion.div variants={fadeInUp} style={{ marginBottom: "2rem" }}>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "1rem" }}>The Mainland Reality</h3>
                <p>From the bustling markets of Oshodi to the dense streets of Surulere, the energy of Lagos is undeniable. But so is the neglect. Gutters are perpetually choked with pure water sachets, uncollected plastics, and rotting organic waste. Every heavy rain turns streets into hazards, spreading disease and stalling local economies. For millions of hard-working Nigerians, this environmental decay is an inescapable daily reality.</p>
              </motion.div>
              
              <motion.div variants={fadeInUp} style={{ marginBottom: "2rem" }}>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "1rem" }}>The Island Illusion</h3>
                <p>Even across the bridge, wealth offers no immunity. The luxury enclaves of the Island—Lekki, Victoria Island, Ikoyi—are routinely brought to their knees by a single downpour. When unregulated plastic waste clogs the drainage network, multimillion-naira estates flood. The water doesn't discriminate, and the localized cleanup efforts simply cannot keep pace with the systemic failure.</p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "1rem" }}>The Breaking Point</h3>
                <p>We watched our communities drown in refuse while traditional cleanup efforts went unrecorded, unrewarded, and ultimately reversed within days. We realized that sweeping the streets wasn't enough. We had to change the culture of disposal itself. Klin-OnChain was born from the dirt of these very gutters—built to make cleanliness verifiable, profitable, and permanent.</p>
              </motion.div>
            </div>
            
            <div className={styles.originImages}>
              <div className={styles.imageWrapperMainland}>
                <ParallaxImage src="/image_047620.jpg" alt="Lagos Mainland Trash" speed={0.2} />
                <div className={styles.imageLabel}>Mainland Reality</div>
              </div>
              <div className={styles.imageWrapperIsland}>
                <ParallaxImage src="/image_047926.jpg" alt="Lagos Island Pollution" speed={0.3} />
                <div className={styles.imageLabel}>Island Illusion</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Problem */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
            className={styles.sectionHeader}
          >
            <h2><StaggeredText text="The Problem Is Real — and Invisible" /></h2>
            <p>Current cleanup efforts disappear with the trash bag.</p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}
          >
            {/* Main Card */}
            <motion.div variants={fadeInUp} className="md:col-span-2 relative overflow-hidden bg-gray-900 rounded-3xl p-6 md:p-10 flex flex-col justify-between shadow-xl border border-gray-800">
              <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">No Accountability</h3>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-md">Community cleanups happen with zero permanent record. Effort goes unverified. When the trash bag is gone, so is the proof.</p>
              </div>
              <EyeOff className="absolute -bottom-10 -right-10 w-48 h-48 md:w-64 md:h-64 text-white opacity-5 pointer-events-none" />
            </motion.div>

            {/* Side Cards */}
            <div className="flex flex-col gap-6 md:col-span-1">
              <motion.div variants={fadeInUp} className="relative overflow-hidden bg-gray-100 rounded-3xl p-6 md:p-8 flex-1 border border-gray-200">
                <div className="relative z-10">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Volunteers Overlooked</h3>
                  <p className="text-sm md:text-base text-gray-600">Citizens doing the hard work are unrecognized, unrewarded, and unsupported.</p>
                </div>
                <UserX className="absolute -bottom-6 -right-6 w-24 h-24 md:w-32 md:h-32 text-gray-900 opacity-5 pointer-events-none" />
              </motion.div>

              <motion.div variants={fadeInUp} className="relative overflow-hidden bg-gray-100 rounded-3xl p-6 md:p-8 flex-1 border border-gray-200">
                <div className="relative z-10">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Government is Blind</h3>
                  <p className="text-sm md:text-base text-gray-600">No real-time visibility into environmental conditions across cities and communities.</p>
                </div>
                <Building className="absolute -bottom-6 -right-6 w-24 h-24 md:w-32 md:h-32 text-gray-900 opacity-5 pointer-events-none" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Solution - Interlocking Grid */}
      <motion.section 
        className="py-32 px-5 relative overflow-hidden bg-gradient-to-br from-white via-emerald-50/50 to-emerald-100/20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className={styles.sectionInner}>
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, margin: "-100px" }} 
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4"><StaggeredText text="The Solution: Klin-OnChain" /></h2>
            <p className="text-lg md:text-xl text-gray-600">Decentralized, Verifiable, Rewarding.</p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}
          >
            {/* Hero Solution Card */}
            <motion.div 
              variants={fadeInUp} 
              whileHover={{ y: -5 }}
              className="md:col-span-2 md:row-span-2 relative overflow-hidden bg-white/70 backdrop-blur-md rounded-3xl p-6 md:p-10 flex flex-col justify-between border border-white/80 shadow-xl hover:border-emerald-500 hover:shadow-emerald-500/20 transition-all duration-300 group"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-emerald-100/50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 md:mb-8 group-hover:scale-110 transition-transform">
                  <MapPin size={32} />
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2 md:mb-4">On-Chain Logs</h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-md">GPS-tagged records stored permanently on Solana. Every cleanup, forever verified. Immutable proof of action that outlives the trash bag.</p>
              </div>
            </motion.div>
            
            {/* Supporting Card 1 */}
            <motion.div 
              variants={fadeInUp} 
              whileHover={{ y: -5 }}
              className="relative overflow-hidden bg-white/70 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/80 shadow-lg hover:border-emerald-500 hover:shadow-emerald-500/20 transition-all duration-300 group"
            >
              <div className="relative z-10">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-100/50 rounded-xl flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                  <Coins size={24} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Auto-Rewards via Smart Contracts</h3>
                <p className="text-sm md:text-base text-gray-600">Smart contracts mint $KLIN to participants. Zero middlemen, zero delays.</p>
              </div>
            </motion.div>

            {/* Supporting Card 2 */}
            <motion.div 
              variants={fadeInUp} 
              whileHover={{ y: -5 }}
              className="relative overflow-hidden bg-white/70 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/80 shadow-lg hover:border-emerald-500 hover:shadow-emerald-500/20 transition-all duration-300 group"
            >
              <div className="relative z-10">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-100/50 rounded-xl flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                  <Building size={24} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Physical Collection Centers</h3>
                <p className="text-sm md:text-base text-gray-600">Walk-in hubs bridging street action to blockchain. Scan QR, weigh, and earn.</p>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Bottom Full-Width Card */}
          <motion.div 
            variants={fadeInUp} 
            whileHover={{ y: -5 }}
            className="mt-6 w-full relative overflow-hidden bg-white/70 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/80 shadow-lg hover:border-emerald-500 hover:shadow-emerald-500/20 transition-all duration-300 group flex items-start md:items-center justify-between"
          >
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-100/50 rounded-xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform flex-shrink-0">
                <Fingerprint size={24} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1">$KLIN → Naira Swap Portal</h3>
                <p className="text-sm md:text-base text-gray-600">Convert rewards to Naira via familiar payment apps (Jupiter DEX powered).</p>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.section>

      {/* Fraud Prevention - Sticky Scroll */}
      <section className={styles.fraudSection}>
        <div className={styles.techGridSticky}>
          {/* Sticky Left Sidebar */}
          <div className={styles.stickyLeft}>
            <div className={styles.techText}>
              <h2><StaggeredText text="5-Layer Fraud Prevention" /></h2>
              <p>
                Fraud prevention built into every layer — making it computationally expensive to attack. Scroll to verify.
              </p>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-12 flex justify-center"
              >
                <ShieldCheck size={120} className="pulse-anim" color="var(--color-primary)" />
              </motion.div>
            </div>
          </div>

          {/* Scrolling Right Content */}
          <div className={styles.scrollingRight}>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-20%", amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={styles.fraudCard}
            >
              <div className={styles.stepNum}>1</div>
              <h3>pHash (Image Deduplication)</h3>
              <p>Every uploaded image is perceptually hashed. If a user tries to upload the same trash bag twice, the smart contract automatically flags and rejects it.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-20%", amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={styles.fraudCard}
            >
              <div className={styles.stepNum}>2</div>
              <h3>GPS Radius Lock</h3>
              <p>Each submission is locked to a 50-meter cooldown radius per time window. You cannot claim multiple cleanups in the exact same spot back-to-back.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-20%", amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={styles.fraudCard}
            >
              <div className={styles.stepNum}>3</div>
              <h3>Wallet & Timestamp Binding</h3>
              <p>Every submission binds the user's wallet address and device timestamp cryptographically. Spoofed data points are rejected by the RPC node.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-20%", amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={styles.fraudCard}
            >
              <div className={styles.stepNum}>4</div>
              <h3>Validator Staking</h3>
              <p>Community validators must stake $KLIN to approve cleanups. Bad actors who approve fraudulent logs are slashed, losing their stake.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-20%", amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={styles.fraudCard}
            >
              <div className={styles.stepNum}>5</div>
              <h3>On-Chain Ledger Check</h3>
              <p>The final layer. Solana's smart contracts run the final verification logic, permanently writing the success to the immutable ledger.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© 2026 KlinOnChain. The blockchain doesn't forget. Neither should we.</p>
      </footer>
    </div>
  );
}
