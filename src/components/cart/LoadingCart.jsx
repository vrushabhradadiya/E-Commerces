import { useSelector } from 'react-redux'
export default function LoadingCart() {
    const Mode = useSelector((state) => state.theme.Mode)
    return (
        <div className={`w-full max-w-sm animate-pulse rounded-2xl border p-3 shadow-sm sm:p-4 ${Mode === 'dark'
                ? 'border-slate-700 bg-slate-800'
                : 'border-slate-200 bg-white'
            }`}>
            <div className={`min-h-[200px] rounded-xl ${Mode === 'dark' ? 'bg-slate-700' : 'bg-slate-200'
                }`}></div>

            <div className={`mt-3 h-5 w-3/4 rounded ${Mode === 'dark' ? 'bg-slate-700' : 'bg-slate-200'
                }`}></div>

            <div className="mt-3 flex gap-2">
                <div className={`h-4 w-20 rounded ${Mode === 'dark' ? 'bg-slate-700' : 'bg-slate-200'
                    }`}></div>
                <div className={`h-4 w-24 rounded ${Mode === 'dark' ? 'bg-slate-700' : 'bg-slate-200'
                    }`}></div>
            </div>

            <div className="mt-3 flex items-center gap-2">
                <div className={`h-6 w-20 rounded ${Mode === 'dark' ? 'bg-slate-700' : 'bg-slate-200'
                    }`}></div>
                <div className={`h-4 w-16 rounded ${Mode === 'dark' ? 'bg-slate-700' : 'bg-slate-200'
                    }`}></div>
            </div>

            <div className={`mt-3 h-11 w-full rounded-lg ${Mode === 'dark' ? 'bg-slate-700' : 'bg-slate-200'
                }`}></div>
        </div>
    )
}
