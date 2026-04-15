import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getWords } from "@/app/actions";
import { AddWordForm, WordList } from "./components";

export default async function LibraryPage() {
  const words = await getWords();

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-700 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            返回
          </Link>
          <h1 className="text-2xl font-bold text-zinc-900">词库管理</h1>
          <p className="text-zinc-500 mt-1">共 {words.length} 个单词</p>
        </div>

        <div className="bg-white rounded-xl border border-zinc-200 p-6 mb-6 relative">
          <h2 className="text-sm font-medium text-zinc-700 mb-3">添加单词</h2>
          <AddWordForm />
        </div>

        <div className="bg-white rounded-xl border border-zinc-200 px-6">
          <WordList words={words} />
        </div>
      </div>
    </div>
  );
}
