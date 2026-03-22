import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getSharedRecord, API_BASE_URL } from '../services/api'

export default function SharedRecord() {
    const { token } = useParams()
    const [data, setData] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchRecord = async () => {
            try {
                const res = await getSharedRecord(token)
                setData(res.data)
            } catch (err) {
                setError(err.response?.data?.detail || 'Failed to load shared record. The link may have expired.')
            } finally {
                setLoading(false)
            }
        }
        fetchRecord()
    }, [token])

    if (loading) {
        return <div className="min-h-screen bg-[#F4F1EC] flex items-center justify-center font-['DM_Sans',sans-serif] text-[#8B8FA8]">Loading securely shared record...</div>
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#F4F1EC] flex items-center justify-center font-['DM_Sans',sans-serif] px-4">
                <div className="bg-white border border-[#DDD8CE] p-8 rounded-2xl max-w-md w-full text-center shadow-sm">
                    <div className="text-4xl mb-4">🔒</div>
                    <h2 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#1A1A2E] mb-2">Access Denied</h2>
                    <p className="text-[#8B8FA8] mb-6">{error}</p>
                    <Link to="/" className="text-[#2D6A4F] font-medium hover:underline text-sm">Return to MedTrack Home</Link>
                </div>
            </div>
        )
    }

    const { record, file_url } = data

    return (
        <div className="min-h-screen bg-[#F4F1EC] font-['DM_Sans',sans-serif] px-4 py-12">
            <div className="max-w-3xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <Link to="/" className="font-['Playfair_Display',serif] text-2xl font-bold text-[#2D6A4F] no-underline">
                        Med<span className="text-[#1A1A2E]">Track</span>
                    </Link>
                    <span className="bg-[#52B788]/10 text-[#2D6A4F] text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#52B788]"></span> Secured Record
                    </span>
                </div>

                <div className="bg-white border border-[#DDD8CE] rounded-3xl p-8 shadow-sm">
                    <div className="border-b border-[#DDD8CE] pb-6 mb-6">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="bg-[#1A1A2E] text-white text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded">
                                {record.document_type}
                            </span>
                            <span className="text-sm font-medium text-[#8B8FA8]">
                                {new Date(record.record_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                            </span>
                        </div>
                        <h1 className="font-['Playfair_Display',serif] text-3xl font-bold text-[#1A1A2E]">
                            {record.diagnosis_or_title}
                        </h1>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xs uppercase tracking-wider text-[#8B8FA8] font-bold mb-3">Extracted Details</h3>
                            {record.extracted_text ? (
                                <div className="bg-[#F4F1EC]/50 p-4 rounded-xl border border-[#DDD8CE]/50 text-sm text-[#1A1A2E] font-mono whitespace-pre-wrap">
                                    {record.extracted_text}
                                </div>
                            ) : (
                                <p className="text-sm text-[#8B8FA8] italic">No text extracted.</p>
                            )}
                        </div>

                        <div>
                            <h3 className="text-xs uppercase tracking-wider text-[#8B8FA8] font-bold mb-3">Attached File</h3>
                            {file_url ? (
                                <a
                                    href={`${API_BASE_URL}${file_url}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="block bg-[#F4F1EC] border border-[#DDD8CE] p-4 rounded-xl hover:border-[#2D6A4F] transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl shadow-sm">📄</div>
                                        <div className="overflow-hidden">
                                            <p className="text-sm font-medium text-[#1A1A2E] truncate group-hover:text-[#2D6A4F] transition-colors">
                                                {record.filename}
                                            </p>
                                            <p className="text-xs text-[#8B8FA8] mt-0.5">Click to view full document</p>
                                        </div>
                                    </div>
                                </a>
                            ) : (
                                <p className="text-sm text-[#8B8FA8] italic">No file attached.</p>
                            )}
                        </div>
                    </div>
                </div>

                <p className="text-center text-xs text-[#8B8FA8] mt-8">
                    This is a securely shared record. The link will expire automatically.
                </p>
            </div>
        </div>
    )
}
