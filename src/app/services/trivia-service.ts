import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TriviaService {

  constructor(private monHttpClient: HttpClient) {}
  
  getCategories() {
    return this.monHttpClient.get(`https://opentdb.com/api_category.php`, {
      responseType: 'text'
    });
  }

  getQuestions(amount: number, category: number) {
    return this.monHttpClient.get(
      `https://opentdb.com/api.php?amount=${amount}&category=${category}&type=multiple`,{
       responseType: 'text' 
    });
  }
}
