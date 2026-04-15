import Link from "next/link";
import { BookOpen, Brain, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDueWords, getWords } from "@/app/actions";
import { cn } from "@/lib/utils";

export default async function Home() {
  const [allWords, dueWords] = await Promise.all([getWords(), getDueWords()]);
  const dueCount = dueWords.length;
  const totalCount = allWords.length;

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">WordReview</h1>
          <p className="mt-1 text-zinc-500">间隔重复，高效记忆</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <Card className="border-zinc-200 shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-zinc-500 flex items-center gap-2">
                <Brain className="w-4 h-4" />
                今日待复习
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-zinc-900">{dueCount}</p>
              <p className="text-xs text-zinc-400 mt-1">个单词</p>
            </CardContent>
          </Card>

          <Card className="border-zinc-200 shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-zinc-500 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                词库总量
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-zinc-900">{totalCount}</p>
              <p className="text-xs text-zinc-400 mt-1">个单词</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-3">
          {dueCount > 0 ? (
            <Link
              href="/review"
              className={cn(buttonVariants({ size: "lg" }), "w-full h-14 text-base")}
            >
              <Brain className="w-5 h-5 mr-2" />
              开始复习（{dueCount} 个）
            </Link>
          ) : (
            <span className={cn(buttonVariants({ size: "lg" }), "w-full h-14 text-base opacity-50 cursor-not-allowed")}>
              <Brain className="w-5 h-5 mr-2" />
              今日复习已完成
            </span>
          )}
          <Link
            href="/library"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full h-14 text-base border-zinc-200")}
          >
            <Plus className="w-5 h-5 mr-2" />
            管理词库
          </Link>
        </div>
      </div>
    </div>
  );
}
