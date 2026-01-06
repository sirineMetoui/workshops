import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './layout/home/home.component';
import { FooterComponent } from './layout/footer/footer.component';
import { not } from 'rxjs/internal/util/not';
import { NotFoundComponent } from './layout/not-found/not-found.component';
import { ListEventComponent } from '../app/features/events/pages/list-event/list-event.component';




  const routes: Routes = [
  
  { path:'home', component: HomeComponent},
    { path:'footer', component: FooterComponent},
  { path:'', redirectTo: 'home', pathMatch: 'full' }
  //,{path:'**', component: NotFoundComponent}
// ,
,  { path: 'events',loadChildren: () => import('./features/events/events.module').then(m => m.EventsModule) },
  
  { path: 'tickets', loadChildren: () => import('./features/tickets/tickets.module').then(m => m.TicketsModule) },
  
  { path: 'feedback', loadChildren: () => import('./features/feedback/feedback.module').then(m => m.FeedbackModule) },
  
  { path: 'users', loadChildren: () => import('./features/users/users.module').then(m => m.UsersModule) } ]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {




 }
