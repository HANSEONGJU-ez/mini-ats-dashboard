type Applicant={
  id: number;
  name: string;
  job: string;
  skills: string[];
  status: string;
  score: number;
  summary: string;
  appliedAt: string;
}

type Status = '합격' | '대기' | '보류' | '탈락'

const STATUS_STYLE: Record<Status, string> = {
  합격: 'bg-emerald-100 text-emerald-700',
  대기: 'bg-violet-100 text-violet-600',
  보류: 'bg-amber-100 text-amber-700',
  탈락: 'bg-red-100 text-red-600',
}

type Props ={
  applicant: Applicant;
  onSelect:(applicant:Applicant) => void;
  isSelected: boolean;
}

export default function ApplicantCard({ applicant, onSelect, isSelected }:Props) {
  return (
    <div
      onClick={() => onSelect(applicant)}
      className={`cursor-pointer rounded-2xl border p-4 shadow-sm transition ${isSelected ? 'border-violet-400 bg-violet-50' : 'border-gray-200 bg-white hover:border-violet-200 hover:bg-violet-50/50'}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-gray-900">{applicant.name}</h3>
          <p className="text-xs text-gray-400">{applicant.job}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[applicant.status as Status] ?? 'bg-gray-100 text-gray-600'}`}>{applicant.status}</span>
      </div>

      <div className="mt-4 flex items-center gap-4 text-sm">
        <span className="font-semibold text-violet-600">{applicant.score}점</span>
        <span className="text-gray-400">{applicant.appliedAt}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {applicant.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}