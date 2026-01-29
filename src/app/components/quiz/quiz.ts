import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TriviaService } from '../../services/trivia-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-quiz',
  imports: [],
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
})
export class Quiz {
  category = signal<number>(0);
  amount = signal<number>(0);
  questions = signal<any[]>([]);

  responseAleatoire = signal<Record<number, string>>({});

  
  shuffleAnswers(answers: string[]) {
    const tableauReponses = [...answers];
    for (let i = tableauReponses.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tableauReponses[i], tableauReponses[j]] = [tableauReponses[j], tableauReponses[i]];
    }
    return tableauReponses;
  }

  reponsesAleatoire(index: number, answer: string) {
    this.responseAleatoire.set({
      ...this.responseAleatoire(),
      [index]: answer,
    });
  }

  
  validerQuiz() {
  let score = 0;

  const reponses = this.responseAleatoire();
  const questions = this.questions();

  questions.forEach((q, idx) => {
    if (reponses[idx] === q.correct_answer) {
      score++;
    }
  });

  this.router.navigate(['/result.html'], {
    queryParams: { score, total: questions.length }
  });
}



  constructor(private activatedRoute: ActivatedRoute, private triviaService: TriviaService, private router: Router) {
    this.category.set(Number(this.activatedRoute.snapshot.queryParamMap.get('category') ?? 0));
    this.amount.set(Number(this.activatedRoute.snapshot.queryParamMap.get('amount') ?? 0));

    this.triviaService.getQuestions(this.amount(), this.category()).subscribe({
      next: (response) => {
        const tableau = JSON.parse(response);
        const results = (tableau.results ?? []).map((q: any) => {
          const answers = this.shuffleAnswers([...q.incorrect_answers, q.correct_answer]);
          return { ...q, answers };
        });
        this.questions.set(results);

      }
    });
  
  }
}

