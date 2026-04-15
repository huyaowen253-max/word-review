"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { reviewWord } from "@/app/actions";

type WordWithProgress = {
  id: number;
  text: string;
  definition: string;
  phonetic: string | null;
  example: string | null;
  progress: { repetition: number; interval: number } | null;
};

const GRADE_LABELS: { grade: number; label: string; color: string }[] = [
  { grade: 0, label: "完全不会", color: "bg-red-500 hover:bg-red-600" },
  { grade: 1, label: "很模糊", color: "bg-orange-500 hover:bg-orange-600" },
  { grade: 2, label: "有印象", color: "bg-yellow-500 hover:bg-yellow-600" },
  { grade: 3, label: "费力想起", color: "bg-lime-500 hover:bg-lime-600" },
  { grade: 4, label: "稍有迟疑", color: "bg-green-500 hover:bg-green-600" },
  { grade: 5, label: "完全记住", color: "bg-emerald-500 hover:bg-emerald-600" },
];

export function ReviewSession({ words }: { words: WordWithProgress[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);
  const [isPending, startTransition] = useTransition();

  const current = words[index];
  const progress = words.length > 0 ? (index / words.length) * 100 : 0;

  function handleGrade(grade: number) {
    if (!current) return;
    startTransition(async () => {
      await reviewWord(current.id, grade);
      if (index + 1 >= words.length) {
        setDone(true);
      } else {
        setFlipped(false);
        // 短暂延迟让翻转动画归位
        setTimeout(() => setIndex((i) => i + 1), 150);
      }
    });
  }

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-24 text-center">
        <CheckCircle2 className="w-16 h-16 text-emerald-500" />
        <div>
          <h2 className="text-2xl font-bold text-zinc-900">今日复习完成！</h2>
          <p className="text-zinc-500 mt-2">共复习了 {words.length} 个单词，继续保持</p>
        </div>
        <a href="/" className={buttonVariants({ variant: "outline" })}>返回首页</a>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Progress bar */}
      <div className="flex items-center gap-3">
        <Progress value={progress} className="flex-1 h-2" />
        <span className="text-sm text-zinc-400 shrink-0">
          {index + 1} / {words.length}
        </span>
      </div>

      {/* Flip card */}
      <div
        className="relative cursor-pointer select-none"
        style={{ perspective: "1200px" }}
        onClick={() => !flipped && setFlipped(true)}
      >
        <div
          className="relative transition-transform duration-500"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            minHeight: "280px",
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 bg-white rounded-2xl border border-zinc-200 flex flex-col items-center justify-center p-8 gap-3"
            style={{ backfaceVisibility: "hidden" }}
          >
            <p className="text-4xl font-bold text-zinc-900 tracking-tight">{current.text}</p>
            {current.phonetic && (
              <p className="text-zinc-400 text-lg">{current.phonetic}</p>
            )}
            <p className="text-sm text-zinc-400 mt-4">点击卡片查看释义</p>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 bg-white rounded-2xl border border-zinc-200 flex flex-col justify-center p-8 gap-4"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div>
              <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1">释义</p>
              <p className="text-lg text-zinc-900">{current.definition}</p>
            </div>
            {current.example && (
              <div>
                <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1">例句</p>
                <p className="text-sm text-zinc-600 italic">{current.example}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grade buttons — only show when flipped */}
      <div
        className={`transition-all duration-300 ${
          flipped ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <p className="text-sm text-zinc-500 text-center mb-3">你记得多清楚？</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {GRADE_LABELS.map(({ grade, label, color }) => (
            <button
              key={grade}
              onClick={() => handleGrade(grade)}
              disabled={isPending}
              className={`${color} text-white rounded-lg py-3 text-sm font-medium transition-colors disabled:opacity-50`}
            >
              {isPending ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
