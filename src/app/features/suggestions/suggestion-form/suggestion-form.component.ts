import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {

  suggestionForm!: FormGroup;
  id!: number;
  isEdit: boolean = false;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private actR: ActivatedRoute,
    private service: SuggestionService
  ) {}

  ngOnInit(): void {
    this.suggestionForm = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Z][a-zA-Z]*$')
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      category: ['', [
        Validators.required
      ]],
      date: [{ value: new Date().toLocaleDateString('fr-FR'), disabled: true }],
      status: [{ value: 'en attente', disabled: true }]
    });

 const idParam = this.actR.snapshot.params['id'];
if (idParam) {
  this.isEdit = true;
  this.id = Number(idParam);
  this.service.getSuggestionById(this.id).subscribe((data) => {
    this.suggestionForm.patchValue(data);
  });
}
  }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      const formData = {
        ...this.suggestionForm.getRawValue(),
        date: new Date(),
        status: 'en attente',
        nbLikes: 0
      };

      if (this.isEdit) {
      
        this.service.updateSuggestion(this.id, formData).subscribe(() => {
          this.router.navigate(['/suggestions']);
        });
      } else {
        
        this.service.addSuggestion(formData).subscribe(() => {
          this.router.navigate(['/suggestions']);
        });
      }
    }
  }
}