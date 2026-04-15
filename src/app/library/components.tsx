"use client";

import { useRef, useState, useTransition } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { addWord, deleteWord } from "@/app/actions";

type Word = {
  id: number;
  text: string;
  definition: string;
  phonetic: string | null;
  progress: { repetition: number; interval: number } | null;
};

export function AddWordForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const ref = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await addWord(formData);
      if ("error" in result) {
        setError(result.error ?? "未知错误");
      } else {
        ref.current?.reset();
      }
    });
  }

  return (
    <form ref={ref} action={handleSubmit} className="flex gap-2">
      <Input
        name="text"
        placeholder="输入英文单词，如 ephemeral"
        className="flex-1 border-zinc-200"
        autoComplete="off"
      />
      <Button type="submit" disabled={isPending} className="shrink-0">
        {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "添加"}
      </Button>
      {error && <p className="text-sm text-red-500 mt-1 absolute translate-y-10">{error}</p>}
    </form>
  );
}

export function WordList({ words }: { words: Word[] }) {
  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  function handleDelete(id: number) {
    setDeletingId(id);
    startTransition(async () => {
      await deleteWord(id);
      setDeletingId(null);
    });
  }

  if (words.length === 0) {
    return (
      <div className="text-center py-16 text-zinc-400">
        <p>词库还是空的，添加第一个单词吧</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-zinc-100">
      {words.map((word) => (
        <li key={word.id} className="flex items-center justify-between py-4 gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-zinc-900">{word.text}</span>
              {word.phonetic && (
                <span className="text-xs text-zinc-400">{word.phonetic}</span>
              )}
              {word.progress && (
                <Badge variant="secondary" className="text-xs">
                  已复习 {word.progress.repetition} 次
                </Badge>
              )}
            </div>
            <p className="text-sm text-zinc-500 mt-0.5 truncate">{word.definition}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 text-zinc-400 hover:text-red-500"
            onClick={() => handleDelete(word.id)}
            disabled={isPending && deletingId === word.id}
          >
            {isPending && deletingId === word.id ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </Button>
        </li>
      ))}
    </ul>
  );
}
