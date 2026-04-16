import { Search } from 'lucide-react'

type Props={
  keyword: string;
  setKeyword: (value:string) => void;
  statusFilter: string;
  setStatusFilter: (value:string) => void;
}

const STATUS_OPTIONS = ['all', '대기', '합격', '보류', '탈락']

export default function FilterBar({
  keyword,
  setKeyword,
  statusFilter,
  setStatusFilter
}:Props) {
  return (
    <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="이름 또는 직무로 검색"
          className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((status) => {
          const isActive = statusFilter === status;

          return(
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? 'bg-violet-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-violet-50 hover:text-violet-600'}`}
            >
              {status === 'all' ? '전체' : status}
            </button>
          )
        })}
      </div>
    </div>
  )
}