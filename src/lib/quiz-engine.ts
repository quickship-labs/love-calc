export interface QuizAnswer {
  questionId: string;
  answerId: string;
}

export interface QuizOption {
  id: string;
  text: string;
  scores: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

export class QuizEngine {
  private answers: QuizAnswer[] = [];
  private questionCount: number;

  constructor(questionCount: number) {
    this.questionCount = questionCount;
  }

  addAnswer(answer: QuizAnswer): void {
    const existingIndex = this.answers.findIndex(
      (a) => a.questionId === answer.questionId
    );
    if (existingIndex >= 0) {
      this.answers[existingIndex] = answer;
    } else {
      this.answers.push(answer);
    }
  }

  isComplete(): boolean {
    return this.answers.length === this.questionCount;
  }

  calculateTopResult(questions: QuizQuestion[]): string | null {
    if (!this.isComplete()) return null;

    const scores: Record<string, number> = {};

    this.answers.forEach((answer) => {
      const question = questions.find((q) => q.id === answer.questionId);
      const option = question?.options.find((o) => o.id === answer.answerId);
      if (option?.scores) {
        Object.entries(option.scores).forEach(([resultId, score]) => {
          scores[resultId] = (scores[resultId] || 0) + score;
        });
      }
    });

    let maxScore = -1;
    let winningId = '';
    Object.entries(scores).forEach(([resultId, score]) => {
      if (score > maxScore) {
        maxScore = score;
        winningId = resultId;
      }
    });

    return winningId || null;
  }

  reset(): void {
    this.answers = [];
  }
}
