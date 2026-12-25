import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paste JD | 공고를 읽고 내가 할 이야기를 찾아요",
  description: "채용공고 한 문장이 지원서의 한 문장으로 바뀌는 과정을 살펴보세요.",
};

type Step = { label: string; heading: string; example: string; hint: string };
const steps: Step[] = [
  { label: "Input", heading: "채용공고에서 한 줄", example: "서비스 지연을 진단하고 응답 속도를 개선할 분을 찾습니다.", hint: "먼저 회사가 해결하려는 문제를 찾으세요." },
  { label: "Function", heading: "내 경험과 연결", example: "검색이 느릴 때 실행 계획을 확인하고 복합 인덱스를 추가했다.", hint: "직접 내린 기술적 결정과 그 이유를 떠올리세요." },
  { label: "Output", heading: "근거가 있는 한 문장", example: "검색 쿼리에 복합 인덱스를 적용해 P95 응답 시간을 820ms에서 240ms로 줄였습니다.", hint: "측정한 조건과 결과를 함께 보여 주세요." },
];

function Stage({ step, index }: { step: Step; index: number }) {
  return (
    <li className={`flex flex-col gap-5 rounded-2xl p-7 ${index === 2 ? "bg-teal-900 text-white" : "bg-white text-slate-900"}`}>
      <span className="font-mono text-sm tracking-wide">0{index + 1} / {step.label}</span>
      <h2 className="text-2xl font-bold">{step.heading}</h2>
      <p className="grow text-lg leading-8">{step.example}</p>
      <p className="border-t border-current/20 pt-4 text-sm leading-6">{step.hint}</p>
    </li>
  );
}

export default function Home() {
  return (
    <main lang="ko" className="min-h-screen bg-stone-100 px-6 py-12 text-slate-950 [word-break:keep-all]">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xl font-bold text-teal-900">Paste JD</p>
        <h1 className="mt-16 mb-6 text-4xl leading-tight font-bold tracking-tight sm:text-6xl">이 공고에 맞춰<br />어떤 경험을 쓸까요?</h1>
        <p className="mb-10 text-lg">백엔드 개발자 공고를 예로 들어, 지원서의 한 문장을 만들어 봅니다.</p>
        <ol className="grid gap-4 lg:grid-cols-3">
          {steps.map((step, index) => <Stage key={step.label} step={step} index={index} />)}
        </ol>
        <p className="mt-5 text-sm text-slate-600">예시 속 수치는 가상입니다. 지원서에는 직접 확인한 결과만 적으세요.</p>
      </div>
    </main>
  );
}
