import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-suggestion-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css']
})
export class SuggestionDetailsComponent implements OnInit {

  suggestion!: Suggestion;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private suggestionService: SuggestionService
  ) {}

 ngOnInit(): void {
  this.id = Number(this.route.snapshot.params['id']);
  this.suggestionService.getSuggestionById(this.id).subscribe((data) => {
    this.suggestion = data;
  });
}
}