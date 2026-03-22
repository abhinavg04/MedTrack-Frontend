import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
    const navigate = useNavigate()

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 bg-[#F4F1EC]/85 backdrop-blur-md border-b border-[#DDD8CE]">
            {/* Logo */}
            <Link to="/" className="font-['Playfair_Display',serif] text-2xl font-bold text-[#2D6A4F] tracking-tight">
                Med<span className="text-[#1A1A2E]">Track</span>
            </Link>

            {/* Nav Links */}
            <ul className="hidden md:flex gap-9 list-none">
                {['Features', 'How It Works', 'Modules', 'Tech'].map((label) => (
                    <li key={label}>
                        <a
                            href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
                            className="text-[#1A1A2E] text-sm font-medium opacity-70 hover:opacity-100 transition-opacity no-underline"
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>

            {/* CTA */}
            <div className="flex items-center gap-4">
                <Link
                    to="/login"
                    className="text-[#1A1A2E] text-sm font-medium hover:text-[#2D6A4F] transition-colors no-underline"
                >
                    Log in
                </Link>
                <button
                    onClick={() => navigate('/register')}
                    className="bg-[#2D6A4F] text-white border-none px-6 py-2.5 rounded-full text-sm font-medium cursor-pointer transition-all duration-200 hover:bg-[#1f5238] hover:-translate-y-px"
                >
                    Get Started
                </button>
            </div>
        </nav>
    )
}
