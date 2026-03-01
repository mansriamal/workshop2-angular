import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent implements OnInit {

  suggestions: Suggestion[] = [];
  favorites: Suggestion[] = [];
  searchTerm: string = '';

  constructor(
    private suggestionService: SuggestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.suggestionService.getSuggestionsList().subscribe((data) => {
      this.suggestions = data;
    });
  }

  get filteredSuggestions(): Suggestion[] {
    if (!this.searchTerm) {
      return this.suggestions;
    }
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

 likeSuggestion(suggestion: Suggestion): void {
  suggestion.nbLikes++;
  this.suggestionService.updateSuggestion(suggestion.id, suggestion).subscribe({
    next: (data) => console.log('Like mis à jour', data),
    error: (err) => {
      console.error('Erreur like', err);
      suggestion.nbLikes--;
    }
  });
}

  deleteSuggestion(id: number): void {
    this.suggestionService.deleteSuggestion(id).subscribe(() => {
      this.suggestions = this.suggestions.filter(s => s.id !== id);
    });
  }

  addToFavorites(suggestion: Suggestion): void {
    if (!this.favorites.find(f => f.id === suggestion.id)) {
      this.favorites.push(suggestion);
      alert(`"${suggestion.title}" ajoutée aux favoris!`);
    } else {
      alert('Cette suggestion est déjà dans vos favoris!');
    }
  }
}