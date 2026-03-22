import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authLogin } from '../services/api'

export default function LoginPage() {
    const navigate = useNavigate()
    const [form, setForm] = useState({ username: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const res = await authLogin(form)
            localStorage.setItem('medtrack_token', res.data.access_token)
            navigate('/dashboard')
        } catch (err) {
            setError(err.response?.data?.detail || 'Login failed. Please check your credentials.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#F4F1EC] flex items-center justify-center px-4">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(82,183,136,0.12)_0%,transparent_70%)] pointer-events-none" />

            <div className="w-full max-w-md relative">
                {/* Logo */}
                <div className="text-center mb-10">
                    <Link to="/" className="font-['Playfair_Display',serif] text-3xl font-bold text-[#2D6A4F] no-underline">
                        Med<span className="text-[#1A1A2E]">Track</span>
                    </Link>
                    <p className="text-[#8B8FA8] text-sm mt-2 font-light">Welcome back — your health, organised.</p>
                </div>

                {/* Card */}
                <div className="bg-[#FDFAF5] border border-[#DDD8CE] rounded-2xl p-8 shadow-[0_20px_60px_rgba(26,26,46,0.08)]">
                    <h1 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#1A1A2E] mb-1">Sign in</h1>
                    <p className="text-sm text-[#8B8FA8] font-light mb-6">Enter your credentials to access your records.</p>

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
                                autoComplete="current-password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="••••••••"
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
                            {loading ? 'Signing in…' : 'Sign in'}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-[#DDD8CE]" />
                        </div>
                        <div className="relative flex justify-center">
                            <span className="bg-[#FDFAF5] px-3 text-xs text-[#8B8FA8]">New to MedTrack?</span>
                        </div>
                    </div>

                    <Link
                        to="/register"
                        className="block text-center w-full border border-[#DDD8CE] text-[#1A1A2E] font-medium py-3 rounded-full text-sm no-underline transition-all hover:border-[#2D6A4F] hover:text-[#2D6A4F]"
                    >
                        Create a free account
                    </Link>
                </div>
            </div>
        </div>
    )
}
