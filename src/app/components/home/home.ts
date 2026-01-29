import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TriviaService } from '../../services/trivia-service';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.html'
})
export class Home {

  formulaire: FormGroup;
  // Exemple d'une propriété déclarée avec signal. Valeur par défaut : Tableau vide
  listeCategories = signal<any>([]);

  constructor(private router: Router, private fb: FormBuilder, private monTriviaService: TriviaService) {

    // Ici on construit simplement notre premier formulaire avec ses vérifications
    this.formulaire = this.fb.group({
      category: ['', [Validators.required]],
      amount: [2, [Validators.required]]
    });

    // On appelle le service TriviaService pour récupérer les catégories. 
    this.monTriviaService.getCategories().subscribe({
      next: (response) => {
        const categories = JSON.parse(response).trivia_categories;
        // Ici on utilise set() pour définir la valeur de la propriété listeCategories
        // Pas besoin de détection de changement ici, la propriété réagit à sa propre mise à jour et se met à jour dans le template
        this.listeCategories.set(categories);
      }
    })

  }

  startQuiz() {
    // Exemple de navigation avec this.router.navigate + passage de paramètres. 
    // On pourra lire ces paramètres dans la route /quiz en appelant la classe ActivatedRoute et en lui demandant 
    // monActivatedRoute.snapshot.queryParamMap.get('category')
    this.router.navigate(['/quiz'], {
      queryParams: {
        category: this.formulaire.get('category')?.value,
        amount: this.formulaire.get('amount')?.value
      }
    });
  }
}
