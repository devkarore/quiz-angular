import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-result',
  imports: [],
  templateUrl: './result.html',
  styleUrl: './result.scss',
})
export class Result {
  score = signal<number>(0);
  total = signal<number>(0);
  

  constructor(private activatedRoute: ActivatedRoute) {
    this.score.set(Number(this.activatedRoute.snapshot.queryParamMap.get('score') ?? 0));
    this.total.set(Number(this.activatedRoute.snapshot.queryParamMap.get('total') ?? 0));
  }

}
