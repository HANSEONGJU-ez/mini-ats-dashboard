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

type Props ={
  applicant: Applicant | null;
  onChangeStatus: (id: number, newStatus: string) => void;
}

const STATUS_BUTTONS = ['합격', '대기', '보류', '탈락']

const STATUS_BADGE: Record<string, string> = {
  '합격': 'bg-emerald-100 text-emerald-700',
  '대기': 'bg-violet-100 text-violet-600',
  '보류': 'bg-amber-100 text-amber-700',
  '탈락': 'bg-red-100 text-red-600',
}

const STATUS_BTN_ACTIVE: Record<string, string> = {
  '합격': 'bg-emerald-600 text-white',
  '대기': 'bg-violet-600 text-white',
  '보류': 'bg-amber-500 text-white',
  '탈락': 'bg-red-600 text-white',
}

export default function ApplicantDetail({ applicant, onChangeStatus }:Props) {
  if(!applicant){
    return (
      <div className="rounded-2xl border border-dashed border-violet-200 bg-white p-6 text-sm text-gray-500">
        지원자를 선택하세요.
      </div>
    )
  }
  
  return(
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{applicant.name}</h2>
          <p className="mt-1 text-sm text-gray-500">{applicant.job}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_BADGE[applicant.status] ?? 'bg-gray-100 text-gray-600'}`}>{applicant.status}</span>
      </div>
      <div className="mt-5 space-y-5">
        <div className="rounded-xl bg-violet-50 p-4">
          <h3 className="text-sm font-semibold text-gray-700">점수</h3>
          <p className="mt-1 text-2xl font-bold text-violet-600">{applicant.score}<span className="text-sm font-medium">점</span></p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700">한 줄 요약</h3>
          <p className="mt-1 text-sm leading-6 text-gray-900">{applicant.summary}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700">보유 기술</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {applicant.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-violet-50 px-2.5 py-1 text-xs text-violet-600"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700">상태 변경</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {STATUS_BUTTONS.map((status) => {
              const isActive = applicant.status === status;

              return(
                <button
                  key={status}
                  type="button"
                  onClick={() => onChangeStatus(applicant.id, status)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? STATUS_BTN_ACTIVE[status] : 'bg-gray-100 text-gray-600 hover:bg-violet-50 hover:text-violet-600'}`}
                >{status}</button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}