import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

/* ─── tiny data sets ──────────────────────────────────────────────── */
const FEATURES = [
    { icon: '📂', name: 'Centralised Repository', desc: 'Store prescriptions, lab reports, and bills in a single, secure location accessible from any device, anytime.' },
    { icon: '🔍', name: 'OCR Data Extraction', desc: 'Advanced OCR powered by Tesseract.js or Google Vision API automatically extracts dates, diagnoses, and costs from uploaded files.' },
    { icon: '📅', name: 'Timeline View', desc: 'Visualize your entire medical history on a clean, filterable timeline — making it effortless to track your health journey.' },
    {
        icon: '🤝', name: 'Doctor Collaboration', desc: "Securely share specific records with your healthcare providers. Control exactly what's visible and for how long."
    },
    { icon: '📤', name: 'PDF Export', desc: 'Generate a clean, summarized PDF of your medical history for consultations, insurance claims, or personal records.' },
    { icon: '🔐', name: 'Security First', desc: 'Enterprise-grade authentication and encrypted file storage on AWS S3 or Firebase ensures your data is always protected.' },
]

const STEPS = [
    { num: '01', title: 'Create Account', desc: 'Register securely and set up your personal health profile with your basic information.' },
    { num: '02', title: 'Upload Records', desc: 'Upload PDFs or images of prescriptions, reports, and bills directly from your device.' },
    { num: '03', title: 'Auto-Organize', desc: 'OCR extracts key data and places records on your timeline — categorized and searchable instantly.' },
    { num: '04', title: 'Share & Export', desc: 'Collaborate with doctors securely or export a summary PDF for consultations and insurance.' },
]

const MODULES = [
    { num: '01', title: 'User Management', desc: 'Handles registration, login, and authentication with secure session management.' },
    { num: '02', title: 'Medical Records Upload', desc: 'Allows users to upload and store medical records — PDFs, images, and scanned documents.' },
    { num: '03', title: 'OCR & Data Extraction', desc: 'Extracts key information like date, diagnosis, and cost from uploaded files automatically.' },
    { num: '04', title: 'Medical History Management', desc: 'Organizes records into a timeline view with intuitive filter and search options.' },
    { num: '05', title: 'Doctor Collaboration', desc: 'Enables secure, controlled sharing of specific records with healthcare providers.' },
    { num: '06', title: 'Export Module', desc: 'Allows users to download their records in a clean, summarized PDF format.' },
]

const TECH = [
    { label: 'React.js', dot: 'bg-blue-500' },
    { label: 'FastAPI', dot: 'bg-green-500' },
    { label: 'PostgreSQL', dot: 'bg-blue-500' },
    { label: 'Tesseract.js', dot: 'bg-amber-500' },
    { label: 'Google Vision API', dot: 'bg-red-400' },
    { label: 'AWS S3', dot: 'bg-amber-500' },
    { label: 'Firebase', dot: 'bg-amber-400' },
    { label: 'Tailwind CSS', dot: 'bg-cyan-400' },
    { label: 'Vite', dot: 'bg-purple-500' },
    { label: 'Axios', dot: 'bg-blue-400' },
    { label: 'JWT Auth', dot: 'bg-green-400' },
    { label: 'Git & GitHub', dot: 'bg-green-500' },
]

const TIMELINE = [
    { date: '14 Mar 2025', name: 'Blood Panel — Full CBC', type: 'Lab Report', typeClass: 'bg-[#2D6A4F]/10 text-[#2D6A4F]' },
    { date: '02 Feb 2025', name: 'Amoxicillin 500mg — Dr. Sharma', type: 'Prescription', typeClass: 'bg-[#C0392B]/10 text-[#C0392B]' },
    { date: '19 Jan 2025', name: 'Apollo Diagnostics — Invoice', type: 'Bill', typeClass: 'bg-[#8B8FA8]/15 text-[#8B8FA8]' },
    { date: '05 Dec 2024', name: 'Chest X-Ray Report', type: 'Radiology', typeClass: 'bg-[#2D6A4F]/10 text-[#2D6A4F]' },
]

/* ─── scroll reveal hook ──────────────────────────────────────────── */
function useScrollReveal() {
    useEffect(() => {
        const els = document.querySelectorAll('[data-reveal]')
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry, _, arr) => {
                if (!entry.isIntersecting) return
                const siblings = [...entry.target.parentElement.querySelectorAll('[data-reveal]')]
                const idx = siblings.indexOf(entry.target)
                setTimeout(() => {
                    entry.target.classList.remove('opacity-0', 'translate-y-7')
                    entry.target.classList.add('opacity-100', 'translate-y-0')
                }, idx * 80)
                io.unobserve(entry.target)
            })
        }, { threshold: 0.1 })
        els.forEach((el) => io.observe(el))
        return () => io.disconnect()
    }, [])
}

/* ─── Reveal wrapper ──────────────────────────────────────────────── */
const Reveal = ({ children, className = '' }) => (
    <div
        data-reveal
        className={`opacity-0 translate-y-7 transition-all duration-[650ms] ease-out ${className}`}
    >
        {children}
    </div>
)

export default function LandingPage() {
    const navigate = useNavigate()
    useScrollReveal()

    return (
        <div className="font-['DM_Sans',sans-serif] bg-[#F4F1EC] text-[#1A1A2E] overflow-x-hidden leading-relaxed">
            {/* Google Fonts */}
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap"
            />

            {/* NAV */}
            <Navbar />

            {/* ── HERO ─────────────────────────────────────────────────────── */}
            <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center pt-28 pb-20 px-8 md:px-16 gap-16 relative overflow-hidden">
                {/* glow */}
                <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(82,183,136,0.15)_0%,transparent_70%)] pointer-events-none" />

                <div className="animate-[fadeUp_0.7s_ease_both]">
                    <div className="inline-flex items-center gap-2 bg-[#2D6A4F]/10 text-[#2D6A4F] text-[0.8rem] font-medium tracking-[0.08em] uppercase px-3.5 py-1.5 rounded-full mb-7">
                        <span className="text-[0.5rem]">◆</span> Secure · Organised · Accessible
                    </div>
                    <h1
                        className="font-['Playfair_Display',serif] text-[clamp(2.8rem,4.5vw,4.2rem)] font-bold leading-[1.1] tracking-[-1px] mb-6"
                        style={{ animation: 'fadeUp 0.7s 0.1s ease both' }}
                    >
                        Your medical history,<br />
                        <em className="italic text-[#2D6A4F]">finally in one place.</em>
                    </h1>
                    <p
                        className="text-[1.05rem] text-[#8B8FA8] max-w-[480px] font-light mb-11 leading-[1.75]"
                        style={{ animation: 'fadeUp 0.7s 0.2s ease both' }}
                    >
                        MedTrack is a secure, centralised platform for managing all your medical records — prescriptions, lab reports, and bills — organised intelligently on a living timeline.
                    </p>
                    <div className="flex gap-4 flex-wrap" style={{ animation: 'fadeUp 0.7s 0.3s ease both' }}>
                        <a
                            href="#features"
                            className="bg-[#2D6A4F] text-white no-underline px-8 py-4 rounded-full text-[0.95rem] font-medium transition-all hover:bg-[#1f5238] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(45,106,79,0.3)]"
                        >
                            Explore Features
                        </a>
                        <a
                            href="#how"
                            className="border border-[#DDD8CE] text-[#1A1A2E] no-underline px-8 py-4 rounded-full text-[0.95rem] font-medium transition-all hover:border-[#2D6A4F] hover:text-[#2D6A4F]"
                        >
                            How It Works
                        </a>
                    </div>
                </div>

                {/* Dashboard mockup */}
                <div className="hidden md:block relative" style={{ animation: 'fadeLeft 0.8s 0.2s ease both' }}>
                    {/* Floating pill 1 */}
                    <div className="absolute -top-6 right-10 flex items-center gap-2 bg-[#FDFAF5] border border-[#DDD8CE] rounded-full px-4 py-2.5 text-xs font-medium shadow-lg z-10 animate-[float_3s_ease-in-out_infinite]">
                        <span className="w-6 h-6 rounded-full bg-[#52B788]/20 text-[#52B788] flex items-center justify-center text-xs">✓</span>
                        Record uploaded securely
                    </div>

                    <div className="bg-[#FDFAF5] border border-[#DDD8CE] rounded-2xl p-7 shadow-[0_20px_60px_rgba(26,26,46,0.08)]">
                        {/* Dash header */}
                        <div className="flex items-center justify-between mb-6">
                            <span className="font-['Playfair_Display',serif] font-semibold text-[1rem]">Medical Timeline</span>
                            <span className="bg-[#52B788]/15 text-[#2D6A4F] text-[0.72rem] font-semibold px-2.5 py-1 rounded-full">● Live</span>
                        </div>

                        {/* Timeline */}
                        <div className="relative pl-5 border-l border-[#DDD8CE]">
                            {TIMELINE.map((item) => (
                                <div key={item.name} className="mb-4 pl-4 relative">
                                    <div className="absolute -left-[18px] top-1.5 w-2 h-2 rounded-full bg-[#52B788] ring-2 ring-white ring-offset-1" />
                                    <div className="text-[0.7rem] text-[#8B8FA8] mb-0.5">{item.date}</div>
                                    <div className="text-[0.85rem] font-medium">{item.name}</div>
                                    <span className={`inline-block text-[0.68rem] px-2 py-0.5 rounded mt-1 font-medium ${item.typeClass}`}>{item.type}</span>
                                </div>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-3 mt-5">
                            {[['24', 'Records'], ['3', 'Shared'], ['2yr', 'History']].map(([n, l]) => (
                                <div key={l} className="bg-[#F4F1EC] rounded-xl px-3 py-3.5 text-center">
                                    <div className="font-['Playfair_Display',serif] text-[1.4rem] font-bold text-[#2D6A4F]">{n}</div>
                                    <div className="text-[0.68rem] text-[#8B8FA8] mt-0.5 font-medium">{l}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Floating pill 2 */}
                    <div className="absolute -bottom-5 left-5 flex items-center gap-2 bg-[#FDFAF5] border border-[#DDD8CE] rounded-full px-4 py-2.5 text-xs font-medium shadow-lg animate-[float_3s_1.5s_ease-in-out_infinite]">
                        <span className="w-6 h-6 rounded-full bg-[#52B788]/20 text-[#52B788] flex items-center justify-center">🔒</span>
                        End-to-end encrypted
                    </div>
                </div>
            </section>

            {/* ── STATS BAND ───────────────────────────────────────────────── */}
            <div className="bg-[#1A1A2E] text-white py-12 grid grid-cols-2 md:grid-cols-4 gap-10 px-8 md:px-16 text-center">
                {[['6', 'Core Modules'], ['100%', 'Secure & Private'], ['OCR', 'Powered Extraction'], ['∞', 'Record Storage']].map(([n, l]) => (
                    <div key={l}>
                        <div className="font-['Playfair_Display',serif] text-[2.4rem] font-bold text-[#52B788]">{n}</div>
                        <div className="text-[0.85rem] opacity-65 mt-1.5 font-light">{l}</div>
                    </div>
                ))}
            </div>

            {/* ── FEATURES ─────────────────────────────────────────────────── */}
            <section id="features" className="py-24 px-8 md:px-16 max-w-[1200px] mx-auto">
                <Reveal>
                    <div className="text-[0.75rem] tracking-[0.12em] uppercase text-[#2D6A4F] font-semibold mb-4">What We Offer</div>
                    <h2 className="font-['Playfair_Display',serif] text-[clamp(2rem,3vw,2.8rem)] font-bold leading-[1.2] tracking-[-0.5px] max-w-[500px] mb-14">Everything your health data needs.</h2>
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {FEATURES.map((f) => (
                        <Reveal key={f.name}>
                            <div className="group bg-[#FDFAF5] border border-[#DDD8CE] rounded-[18px] p-8 transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(26,26,46,0.1)] relative overflow-hidden">
                                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2D6A4F] to-[#52B788] opacity-0 group-hover:opacity-100 transition-opacity duration-[250ms]" />
                                <div className="w-12 h-12 rounded-[14px] flex items-center justify-center text-2xl mb-5 bg-[#2D6A4F]/8">{f.icon}</div>
                                <div className="font-['Playfair_Display',serif] text-[1.1rem] font-semibold mb-2">{f.name}</div>
                                <div className="text-[0.87rem] text-[#8B8FA8] leading-[1.7] font-light">{f.desc}</div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
            <section id="how" className="bg-[#1A1A2E] text-white py-24 px-8 md:px-16">
                <div className="max-w-[1100px] mx-auto">
                    <Reveal>
                        <div className="text-[0.75rem] tracking-[0.12em] uppercase text-[#52B788] font-semibold mb-4">Process</div>
                        <h2 className="font-['Playfair_Display',serif] text-[clamp(2rem,3vw,2.8rem)] font-bold leading-[1.2] mb-14">
                            From upload to insight<br />in minutes.
                        </h2>
                    </Reveal>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 relative">
                        <div className="hidden md:block absolute top-7 left-10 right-10 h-px bg-white/10" />
                        {STEPS.map((s) => (
                            <Reveal key={s.num}>
                                <div className="text-center relative">
                                    <div className="w-14 h-14 rounded-full border border-[#52B788]/30 flex items-center justify-center font-['Playfair_Display',serif] text-xl font-bold text-[#52B788] mx-auto mb-5 bg-[#1A1A2E] relative z-10">
                                        {s.num}
                                    </div>
                                    <div className="text-[0.95rem] font-semibold mb-2">{s.title}</div>
                                    <div className="text-[0.82rem] opacity-55 leading-[1.65] font-light">{s.desc}</div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── MODULES ──────────────────────────────────────────────────── */}
            <section id="modules" className="py-24 px-8 md:px-16 max-w-[1200px] mx-auto">
                <Reveal>
                    <div className="text-[0.75rem] tracking-[0.12em] uppercase text-[#2D6A4F] font-semibold mb-4">System Architecture</div>
                    <h2 className="font-['Playfair_Display',serif] text-[clamp(2rem,3vw,2.8rem)] font-bold leading-[1.2] tracking-[-0.5px] max-w-[500px] mb-14">Six modules, one seamless experience.</h2>
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {MODULES.map((m) => (
                        <Reveal key={m.num}>
                            <div className="bg-[#FDFAF5] border border-[#DDD8CE] rounded-xl px-7 py-6 flex items-start gap-4 transition-colors hover:border-[#52B788]">
                                <div className="font-['Playfair_Display',serif] text-[1.3rem] font-bold text-[#2D6A4F] opacity-40 min-w-[32px]">{m.num}</div>
                                <div>
                                    <div className="font-semibold text-[0.9rem] mb-1">{m.title}</div>
                                    <div className="text-[0.82rem] text-[#8B8FA8] font-light">{m.desc}</div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* ── TECH STACK ───────────────────────────────────────────────── */}
            <section id="tech" className="bg-[#E8D5B7] py-20 px-8 md:px-16">
                <div className="max-w-[1100px] mx-auto">
                    <Reveal>
                        <div className="text-[0.75rem] tracking-[0.12em] uppercase text-[#2D6A4F] font-semibold mb-4">Technology</div>
                        <h2 className="font-['Playfair_Display',serif] text-[clamp(2rem,3vw,2.8rem)] font-bold leading-[1.2] tracking-[-0.5px] max-w-[500px] mb-10">Built with a modern, robust stack.</h2>
                    </Reveal>
                    <Reveal>
                        <div className="flex flex-wrap gap-3">
                            {TECH.map((t) => (
                                <div
                                    key={t.label}
                                    className="bg-[#FDFAF5] border border-[#DDD8CE] rounded-full px-5 py-2.5 text-[0.85rem] font-medium flex items-center gap-2 transition-all hover:border-[#2D6A4F] hover:text-[#2D6A4F] hover:-translate-y-0.5 cursor-default"
                                >
                                    <span className={`w-2 h-2 rounded-full ${t.dot}`} />
                                    {t.label}
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ── CTA ──────────────────────────────────────────────────────── */}
            <section className="py-24 px-8 text-center max-w-[800px] mx-auto">
                <Reveal>
                    <div className="text-[0.75rem] tracking-[0.12em] uppercase text-[#2D6A4F] font-semibold mb-4">Get Started</div>
                    <h2 className="font-['Playfair_Display',serif] text-[clamp(2rem,3vw,2.8rem)] font-bold leading-[1.2] mb-5">Take control of your health records today.</h2>
                    <p className="text-[#8B8FA8] font-light mb-10">Join MedTrack and experience a smarter, safer way to manage your medical history — wherever life takes you.</p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <button
                            onClick={() => navigate('/register')}
                            className="bg-[#2D6A4F] text-white px-8 py-4 rounded-full text-[0.95rem] font-medium transition-all hover:bg-[#1f5238] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(45,106,79,0.3)]"
                        >
                            Create Free Account
                        </button>
                        <a href="#features" className="border border-[#DDD8CE] text-[#1A1A2E] no-underline px-8 py-4 rounded-full text-[0.95rem] font-medium transition-all hover:border-[#2D6A4F] hover:text-[#2D6A4F]">
                            Learn More
                        </a>
                    </div>
                </Reveal>
            </section>

            {/* ── FOOTER ───────────────────────────────────────────────────── */}
            <footer className="bg-[#1A1A2E] text-white px-8 md:px-16 py-12 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="font-['Playfair_Display',serif] text-2xl font-bold text-[#52B788]">
                    Med<span className="text-white">Track</span>
                </div>
                <div className="text-[0.8rem] opacity-40 font-light">© 2025 MedTrack. Secure medical records management.</div>
            </footer>

            {/* Keyframe animations */}
            <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeLeft {
          from { opacity: 0; transform: translateX(32px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-8px); }
        }
      `}</style>
        </div>
    )
}
