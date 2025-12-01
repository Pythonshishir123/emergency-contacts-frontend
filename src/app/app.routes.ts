import { Routes } from '@angular/router';
import { ListComponent } from './list/list';  // From list.ts
import { AddComponent } from './add/add';  // From add.ts
import { EditComponent } from './edit/edit';  // From edit.ts

export const routes: Routes = [
  { path: '', redirectTo: '/list', pathMatch: 'full' },
  { path: 'list', component: ListComponent },
  { path: 'add', component: AddComponent },
  { path: 'edit/:id', component: EditComponent },
];