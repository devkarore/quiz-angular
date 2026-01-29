import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Result } from './components/result/result';
import { Quiz } from './components/quiz/quiz';


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'quiz', component: Quiz },
  { path: 'result.html', component: Result }
];
