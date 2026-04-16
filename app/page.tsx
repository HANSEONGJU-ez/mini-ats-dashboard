'use client'

import { useState } from 'react'
import ApplicantList from './components/ApplicantList';
import ApplicantDetail from './components/ApplicantDetail';
import { mockApplicants } from '@/data/mockApplicants';
import FilterBar from './components/FilterBar';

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

export default function HomePage() {
  const [applicants, setApplicants] = useState(mockApplicants);
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const filteredApplicants = applicants.filter((applicant) => {
    const lowerKeyword = keyword.toLowerCase();

    const matchKeyword = applicant.name.toLowerCase().includes(lowerKeyword) || applicant.job.toLowerCase().includes(lowerKeyword)

    const matchStatus = 
    statusFilter === 'all' || applicant.status === statusFilter;

    return matchKeyword && matchStatus;
  });

  const handleChangeStatus = (id:number, newStatus:string) => {
    setApplicants((prev) => // 리스트를 바꿔주는거
      prev.map((applicant) =>
        applicant.id === id ? {...applicant, status:newStatus} : applicant
      )
    );

    setSelectedApplicant((prev) => // 선택된 상세를 바꿔주는거
      prev && prev.id === id ? {...prev, status:newStatus} : prev
    );

    const currentApplicant = applicants.find((item) => item.id === id);

    if(currentApplicant){
      setToastMessage(`${currentApplicant.name} 지원자의 상태가 "${newStatus}"로 변경되었습니다.`);
      setToastVisible(true);
      setTimeout(() => {
        setToastVisible(false);
      }, 2000)
      
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full border border-violet-200 bg-violet-50 px-4 py-1 text-sm font-semibold text-violet-600">Mini ATS Dashboard</span>
          <h1 className="mt-4 text-4xl/12 font-extrabold tracking-tight text-gray-900">지원자를 한눈에<br/><span className="text-violet-600">관리</span>하세요</h1>
          <p className="mt-3 text-sm text-gray-400">지원 현황을 확인하고, 상태를 변경하며, 인재를 관리하세요.</p>
        </div>

        <FilterBar keyword={keyword} setKeyword={setKeyword} statusFilter={statusFilter} setStatusFilter={setStatusFilter} />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ApplicantList
            applicants={filteredApplicants}
            onSelect={setSelectedApplicant}
            selectedApplicant={selectedApplicant}
          />
          <ApplicantDetail applicant={selectedApplicant} onChangeStatus={handleChangeStatus} />
        </div>

        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-slate-900 px-5 py-3 text-sm text-white shadow-lg transition-all duration-300 ease-out ${toastVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}`}>
          {toastMessage}
        </div>
      </div>
    </main>
  );
}
