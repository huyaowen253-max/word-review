export interface SRSInput {
  grade: number;      // 0-5，用户评分
  repetition: number;
  easiness: number;
  interval: number;
}

export interface SRSResult {
  repetition: number;
  easiness: number;
  interval: number;
  nextReview: Date;
}

/**
 * SM-2 算法实现
 * grade: 0-5
 *   5 = 完全记住，毫不费力
 *   4 = 记住，稍有迟疑
 *   3 = 记住，但很费力
 *   2 = 没记住，但看到答案后觉得很熟悉
 *   1 = 没记住，看到答案后有点印象
 *   0 = 完全不记得
 */
export function sm2(input: SRSInput): SRSResult {
  const { grade, repetition, interval } = input;
  let { easiness } = input;

  // easiness factor 更新公式
  easiness = easiness + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  if (easiness < 1.3) easiness = 1.3;

  let newRepetition: number;
  let newInterval: number;

  if (grade < 3) {
    // 评分不及格，重置
    newRepetition = 0;
    newInterval = 1;
  } else {
    newRepetition = repetition + 1;
    if (repetition === 0) {
      newInterval = 1;
    } else if (repetition === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * easiness);
    }
  }

  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + newInterval);
  // 重置时间到当天开始，避免时区偏差
  nextReview.setHours(0, 0, 0, 0);

  return {
    repetition: newRepetition,
    easiness: parseFloat(easiness.toFixed(4)),
    interval: newInterval,
    nextReview,
  };
}
