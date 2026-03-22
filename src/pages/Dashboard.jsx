import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRecords, uploadRecord, shareRecord, API_BASE_URL } from '../services/api'

export default function Dashboard() {
    const navigate = useNavigate()
    const [records, setRecords] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState('All')

    // Upload State
    const [isUploading, setIsUploading] = useState(false)
    const [uploadError, setUploadError] = useState('')

    useEffect(() => {
        fetchRecords()
    }, [])

    const fetchRecords = async () => {
        try {
            const res = await getRecords()
            setRecords(res.data)
        } catch (err) {
            if (err.response?.status === 401) {
                navigate('/login') // Token expired or invalid
            }
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('medtrack_token')
        navigate('/')
    }

    const handleFileUpload = async (e) => {
        const file = e.target.files[0]
        if (!file) return

        setIsUploading(true)
        setUploadError('')
        try {
            await uploadRecord(file)
            await fetchRecords() // Refresh timeline
        } catch (err) {
            setUploadError(err.response?.data?.detail || 'Failed to upload document')
        } finally {
            setIsUploading(false)
        }
        // Reset file input
        e.target.value = null
    }

    const handleExport = () => {
        // Navigate to the export endpoint using the stored JWT token
        const token = localStorage.getItem('medtrack_token')
        if (!token) return navigate('/login')

        // In a real app we'd fetch the blob with auth headers, 
        // but for simplicity we can just do a fetch and trigger download
        fetch(`${API_BASE_URL}/records/export/pdf`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(response => response.blob())
            .then(blob => {
                const url = window.URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = `medtrack_history.pdf`
                document.body.appendChild(a)
                a.click()
                a.remove()
            })
            .catch(err => console.error(err))
    }

    const handleShare = async (recordId) => {
        try {
            const res = await shareRecord(recordId)
            // Generates absolute URL for the frontend
            const shareUrl = `${window.location.origin}${res.data.share_url}`
            await navigator.clipboard.writeText(shareUrl)
            alert(`Share link copied to clipboard!\n${shareUrl}`)
        } catch (err) {
            alert("Failed to generate share link.")
        }
    }

    // Derived state for filtering
    const filteredRecords = records.filter(r => filter === 'All' || r.document_type === filter)
    const uniqueTypes = ['All', ...new Set(records.map(r => r.document_type))]

    return (
        <div className="min-h-screen bg-[#F4F1EC] font-['DM_Sans',sans-serif]">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-[#F4F1EC]/80 backdrop-blur-md border-b border-[#DDD8CE] px-6 py-4 flex items-center justify-between">
                <div className="font-['Playfair_Display',serif] text-2xl font-bold text-[#2D6A4F]">
                    Med<span className="text-[#1A1A2E]">Track</span>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={fetchRecords}
                        className="text-sm font-medium text-[#8B8FA8] hover:text-[#1A1A2E] transition-colors"
                    >
                        Refresh
                    </button>
                    <button
                        onClick={handleLogout}
                        className="text-sm font-medium text-[#1A1A2E] bg-[#DDD8CE]/30 px-4 py-2 rounded-full hover:bg-[#DDD8CE]/60 transition-colors"
                    >
                        Sign out
                    </button>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-12">
                {/* Header section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="font-['Playfair_Display',serif] text-4xl font-bold text-[#1A1A2E] mb-2">
                            Your Medical History
                        </h1>
                        <p className="text-[#8B8FA8]">Manage, view, and share your records securely.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Hidden file input */}
                        <input
                            type="file"
                            id="upload-record"
                            className="hidden"
                            onChange={handleFileUpload}
                            accept=".pdf,.png,.jpg,.jpeg"
                            disabled={isUploading}
                        />
                        {/* Upload Button */}
                        <label
                            htmlFor="upload-record"
                            className={`cursor-pointer inline-flex items-center justify-center bg-[#2D6A4F] text-white font-medium px-6 py-3 rounded-full text-sm transition-all hover:bg-[#1f5238] shadow-sm ${isUploading ? 'opacity-70 pointer-events-none' : ''}`}
                        >
                            {isUploading ? 'Uploading & parsing...' : '+ Upload Record'}
                        </label>
                        {/* Export stub */}
                        <button
                            onClick={handleExport}
                            className="inline-flex items-center justify-center bg-white border border-[#DDD8CE] text-[#1A1A2E] font-medium px-6 py-3 rounded-full text-sm transition-all hover:border-[#2D6A4F] hover:text-[#2D6A4F] shadow-sm"
                        >
                            Export PDF
                        </button>
                    </div>
                </div>

                {uploadError && (
                    <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
                        {uploadError}
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-20 text-[#8B8FA8]">Loading records...</div>
                ) : records.length === 0 ? (
                    <div className="text-center py-20 bg-white border border-dashed border-[#DDD8CE] rounded-3xl">
                        <h3 className="text-lg font-medium text-[#1A1A2E] mb-2">No records found</h3>
                        <p className="text-[#8B8FA8] text-sm mb-6">Upload your first medical record to start building your timeline.</p>
                        <label
                            htmlFor="upload-record"
                            className="cursor-pointer inline-flex text-[#2D6A4F] font-medium text-sm hover:underline"
                        >
                            Upload a document →
                        </label>
                    </div>
                ) : (
                    <>
                        {/* Filters */}
                        <div className="flex flex-wrap gap-2 mb-8">
                            {uniqueTypes.map(type => (
                                <button
                                    key={type}
                                    onClick={() => setFilter(type)}
                                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${filter === type
                                        ? 'bg-[#1A1A2E] text-white'
                                        : 'bg-white border border-[#DDD8CE] text-[#8B8FA8] hover:border-[#2D6A4F] hover:text-[#2D6A4F]'
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>

                        {/* Timeline View */}
                        <div className="relative pl-6 border-l-2 border-[#DDD8CE]/50 space-y-10">
                            {filteredRecords.map((record) => (
                                <div key={record.id} className="relative">
                                    {/* Timeline dot */}
                                    <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-[#52B788] rounded-full border-2 border-[#F4F1EC] shadow-sm" />

                                    {/* Record Card */}
                                    <div className="bg-white border border-[#DDD8CE] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group">
                                        <div className="flex flex-col md:flex-row gap-4 justify-between items-start">

                                            <div className="space-y-3 flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-medium text-[#8B8FA8]">
                                                        {new Date(record.record_date).toLocaleDateString(undefined, {
                                                            year: 'numeric', month: 'short', day: 'numeric'
                                                        })}
                                                    </span>
                                                    <span className="bg-[#52B788]/10 text-[#2D6A4F] text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded">
                                                        {record.document_type}
                                                    </span>
                                                </div>

                                                <div>
                                                    <h3 className="font-['Playfair_Display',serif] text-xl font-bold text-[#1A1A2E]">
                                                        {record.diagnosis_or_title}
                                                    </h3>
                                                    <p className="text-sm text-[#8B8FA8] mt-1 break-all flex items-center gap-2">
                                                        📎 {record.filename}
                                                        <a
                                                            href={`http://localhost:8001/${record.file_path}`}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="text-[#2D6A4F] hover:underline"
                                                        >
                                                            View File
                                                        </a>
                                                    </p>
                                                </div>

                                                {/* OCR Data snippet */}
                                                {record.extracted_text && (
                                                    <div className="mt-4 p-3 bg-[#F4F1EC]/50 rounded-xl border border-[#DDD8CE]/50 text-xs text-[#8B8FA8] font-mono line-clamp-2">
                                                        {record.extracted_text}
                                                    </div>
                                                )}

                                            </div>

                                            {/* Right side actions / info */}
                                            <div className="flex flex-col items-end gap-3 min-w-[120px]">
                                                {record.cost && (
                                                    <div className="text-right">
                                                        <div className="text-[10px] uppercase tracking-wider text-[#8B8FA8] font-bold mb-0.5">Cost</div>
                                                        <div className="font-['Playfair_Display',serif] text-lg font-bold text-[#1A1A2E]">
                                                            ${record.cost.toFixed(2)}
                                                        </div>
                                                    </div>
                                                )}

                                                <button
                                                    onClick={() => handleShare(record.id)}
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium text-[#2D6A4F] bg-[#52B788]/10 hover:bg-[#52B788]/20 px-3 py-1.5 rounded-full mt-auto"
                                                >
                                                    Share Securely
                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}
