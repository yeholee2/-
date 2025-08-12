import React, { useState } from 'react';
import { Bookmark, Brain, ChevronLeft } from 'lucide-react';

type Policy = {
  id: number;
  title: string;
  benefit: string;
  description: string;
  aiSummary: string;
};

const policyData: Policy[] = [
  {
    id: 1,
    title: '청년 주거비 지원',
    benefit: '월 최대 20만원',
    description: '만 19-34세 청년의 월세 부담 경감',
    aiSummary:
      '만 25세 청년, 서울 마포구 거주 시 월 18만원 주거비 지원 + 지역 가산금 혜택 예상',
  },
  {
    id: 2,
    title: '취업성공패키지',
    benefit: '참여수당 + 취업성공수당',
    description: '맞춤형 취업지원 서비스',
    aiSummary: '6개월 과정 수료 시 최대 180만원 지원 + 취업 성공률 73%',
  },
];

const RecommendationScreen: React.FC<{ onSelectPolicy: (p: Policy) => void }> = ({ onSelectPolicy }) => {
  return (
    <div className="p-6 space-y-4 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">정책 추천</h2>
      {policyData.map((policy) => (
        <div
          key={policy.id}
          className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center cursor-pointer hover:shadow-md transition"
          onClick={() => onSelectPolicy(policy)}
        >
          <div>
            <h3 className="font-semibold text-gray-800">{policy.title}</h3>
            <p className="text-purple-600 text-sm font-medium">{policy.benefit}</p>
            <p className="text-gray-600 text-sm">{policy.description}</p>
          </div>
          <Bookmark size={20} className="text-gray-400" />
        </div>
      ))}
    </div>
  );
};

const PolicyDetailScreen: React.FC<{ policy: Policy; onBack: () => void }> = ({ policy, onBack }) => {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <button className="mb-4 flex items-center text-gray-600 hover:text-gray-800" onClick={onBack}>
        <ChevronLeft size={16} className="mr-1" /> 뒤로가기
      </button>

      <h2 className="text-xl font-bold mb-4">{policy.title}</h2>

      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1 rounded-2xl mb-6 shadow-md">
        <div className="bg-white rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="text-purple-500" size={20} />
            <span className="font-semibold text-gray-800">AI 맞춤 요약</span>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">{policy.aiSummary}</p>
          <p className="text-xs text-gray-500 mt-2">내 정보 기반 맞춤 분석</p>
        </div>
      </div>

      <p className="text-gray-700 mb-6">{policy.description}</p>
      <p className="text-purple-600 font-semibold mb-6">혜택: {policy.benefit}</p>

      <button className="w-full bg-purple-500 text-white py-3 rounded-xl font-semibold">정책 신청하기</button>
    </div>
  );
};

const App: React.FC = () => {
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  return (
    <div className="min-h-screen bg-gray-50">
      {!selectedPolicy ? (
        <RecommendationScreen onSelectPolicy={setSelectedPolicy} />
      ) : (
        <PolicyDetailScreen policy={selectedPolicy} onBack={() => setSelectedPolicy(null)} />
      )}
    </div>
  );
};

export default App;
