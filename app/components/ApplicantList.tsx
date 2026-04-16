import ApplicantCard from './ApplicantCard';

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
  applicants: Applicant[];
  onSelect:(applicant:Applicant) => void;
  selectedApplicant: Applicant | null;
}

export default function ApplicantList({ applicants, onSelect, selectedApplicant }:Props) {
  if(applicants.length === 0){
    return(
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
        조건에 맞는 지원자가 없습니다.
      </div>
    )
  }
  
  return (
    <div className='flex flex-col gap-4'>
      {applicants.map((applicant) => (
        <ApplicantCard
          key={applicant.id}
          applicant={applicant}
          onSelect={onSelect}
          isSelected={selectedApplicant?.id === applicant.id}
        />
      ))}
    </div>
  )
}