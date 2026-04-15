import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getDueWords } from "@/app/actions";
import { ReviewSession } from "./components";

export default async function ReviewPage() {
  const dueWords = await getDueWords();

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-700 mb-6">
            <ArrowLeft className="w-4 h-4" />
            返回
          </Link>
          <h1 className="text-2xl font-bold text-zinc-900">今日复习</h1>
        </div>

        {dueWords.length === 0 ? (
          <div className="text-center py-24 text-zinc-400">
            <p className="text-lg">今日没有需要复习的单词</p>
            <Link href="/library" className="text-sm text-zinc-500 underline mt-2 inline-block">
              去添加单词
            </Link>
          </div>
        ) : (
          <ReviewSession words={dueWords} />
        )}
      </div>
    </div>
  );
}
