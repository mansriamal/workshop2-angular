import { Routes } from '@angular/router';
import { ListSuggestionComponent } from './suggestions-list/list-suggestion.component';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';

export const SUGGESTIONS_ROUTES: Routes = [
  { path: '', component: ListSuggestionComponent },
  { path: ':id', component: SuggestionDetailsComponent }
];