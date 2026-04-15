"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { sm2 } from "@/lib/srs";

// Mock 词典数据，后续可替换为真实 API（如 Free Dictionary API）
function mockLookup(text: string): {
  definition: string;
  phonetic: string;
  example: string;
} {
  return {
    definition: `[释义待完善] ${text} 的中文释义`,
    phonetic: `/${text}/`,
    example: `This is an example sentence using "${text}".`,
  };
}

export async function addWord(formData: FormData) {
  const text = (formData.get("text") as string)?.trim().toLowerCase();
  if (!text) return { error: "单词不能为空" };

  const existing = await prisma.word.findUnique({ where: { text } });
  if (existing) return { error: "单词已存在" };

  const { definition, phonetic, example } = mockLookup(text);

  const word = await prisma.word.create({
    data: {
      text,
      definition,
      phonetic,
      example,
      progress: { create: {} }, // 使用 Progress 模型默认值
    },
  });

  revalidatePath("/");
  revalidatePath("/library");
  return { success: true, wordId: word.id };
}

export async function reviewWord(wordId: number, grade: number) {
  if (grade < 0 || grade > 5) return { error: "评分必须在 0-5 之间" };

  const progress = await prisma.progress.findUnique({ where: { wordId } });
  if (!progress) return { error: "未找到该单词的学习记录" };

  const result = sm2({
    grade,
    repetition: progress.repetition,
    easiness: progress.easiness,
    interval: progress.interval,
  });

  await prisma.progress.update({
    where: { wordId },
    data: {
      repetition: result.repetition,
      easiness: result.easiness,
      interval: result.interval,
      nextReview: result.nextReview,
    },
  });

  revalidatePath("/");
  return { success: true, nextReview: result.nextReview };
}

export async function getWords() {
  return prisma.word.findMany({
    include: { progress: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getDueWords() {
  return prisma.word.findMany({
    where: {
      progress: {
        nextReview: { lte: new Date() },
      },
    },
    include: { progress: true },
    orderBy: { progress: { nextReview: "asc" } },
  });
}

export async function deleteWord(id: number) {
  await prisma.word.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/library");
}
