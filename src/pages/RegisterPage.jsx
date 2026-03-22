import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authRegister } from '../services/api'

export default function RegisterPage() {
    const navigate = useNavigate()
    const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        if (form.password !== form.confirm) {
            setError('Passwords do not match.')
            return
        }
        setLoading(true)
        try {
            await authRegister({ username: form.username, email: form.email, password: form.password })
            navigate('/login')
        } catch (err) {
            setError(err.response?.data?.detail || 'Registration failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#F4F1EC] flex items-center justify-center px-4 py-12">
            {/* Background glow */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(82,183,136,0.10)_0%,transparent_70%)] pointer-events-none" />

            <div className="w-full max-w-md relative">
                {/* Logo */}
                <div className="text-center mb-10">
                    <Link to="/" className="font-['Playfair_Display',serif] text-3xl font-bold text-[#2D6A4F] no-underline">
                        Med<span className="text-[#1A1A2E]">Track</span>
                    </Link>
                    <p className="text-[#8B8FA8] text-sm mt-2 font-light">Start your health journey in seconds.</p>
                </div>

                {/* Eyebrow badge */}
                <div className="flex justify-center mb-6">
                    <span className="inline-flex items-center gap-2 bg-[#2D6A4F]/10 text-[#2D6A4F] text-xs font-medium tracking-widest uppercase px-4 py-1.5 rounded-full">
                        <span className="text-[8px]">◆</span> Secure · Organised · Accessible
                    </span>
                </div>

                {/* Card */}
                <div className="bg-[#FDFAF5] border border-[#DDD8CE] rounded-2xl p-8 shadow-[0_20px_60px_rgba(26,26,46,0.08)]">
                    <h1 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#1A1A2E] mb-1">Create account</h1>
                    <p className="text-sm text-[#8B8FA8] font-light mb-6">Your personal health record vault awaits.</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Username */}
                        <div>
                            <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5" htmlFor="username">
                                Username
                            </label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                required
                                autoComplete="username"
                                value={form.username}
                                onChange={handleChange}
                                placeholder="your_username"
                                className="w-full px-4 py-3 rounded-xl border border-[#DDD8CE] bg-[#F4F1EC] text-[#1A1A2E] text-sm placeholder:text-[#8B8FA8] outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/20 transition-all"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5" htmlFor="email">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                autoComplete="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className="w-full px-4 py-3 rounded-xl border border-[#DDD8CE] bg-[#F4F1EC] text-[#1A1A2E] text-sm placeholder:text-[#8B8FA8] outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/20 transition-all"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5" htmlFor="password">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                minLength={8}
                                autoComplete="new-password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Min. 8 characters"
                                className="w-full px-4 py-3 rounded-xl border border-[#DDD8CE] bg-[#F4F1EC] text-[#1A1A2E] text-sm placeholder:text-[#8B8FA8] outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/20 transition-all"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-[#1A1A2E] mb-1.5" htmlFor="confirm">
                                Confirm password
                            </label>
                            <input
                                id="confirm"
                                name="confirm"
                                type="password"
                                required
                                autoComplete="new-password"
                                value={form.confirm}
                                onChange={handleChange}
                                placeholder="Repeat your password"
                                className="w-full px-4 py-3 rounded-xl border border-[#DDD8CE] bg-[#F4F1EC] text-[#1A1A2E] text-sm placeholder:text-[#8B8FA8] outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/20 transition-all"
                            />
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#2D6A4F] text-white font-medium py-3 rounded-full text-sm transition-all hover:bg-[#1f5238] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(45,106,79,0.3)] disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                        >
                            {loading ? 'Creating account…' : 'Create free account'}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-[#DDD8CE]" />
                        </div>
                        <div className="relative flex justify-center">
                            <span className="bg-[#FDFAF5] px-3 text-xs text-[#8B8FA8]">Already have an account?</span>
                        </div>
                    </div>

                    <Link
                        to="/login"
                        className="block text-center w-full border border-[#DDD8CE] text-[#1A1A2E] font-medium py-3 rounded-full text-sm no-underline transition-all hover:border-[#2D6A4F] hover:text-[#2D6A4F]"
                    >
                        Sign in instead
                    </Link>
                </div>

                {/* Terms note */}
                <p className="text-center text-xs text-[#8B8FA8] mt-6 font-light">
                    By creating an account you agree to our Terms of Service and Privacy Policy.
                </p>
            </div>
        </div>
    )
}
