import { Routes } from '@angular/router';
import { ListSuggestionComponent } from './suggestions-list/list-suggestion.component';
import { SuggestionFormComponent } from './suggestion-form/suggestion-form.component';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';

export const SUGGESTIONS_ROUTES: Routes = [
  { path: '', component: ListSuggestionComponent },
  { path: 'add', component: SuggestionFormComponent },
  { path: 'edit/:id', component: SuggestionFormComponent },
  { path: ':id', component: SuggestionDetailsComponent }
];