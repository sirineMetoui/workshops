import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './layout/home/home.component';
import { FooterComponent } from './layout/footer/footer.component';
import { not } from 'rxjs/internal/util/not';
import { NotFoundComponent } from './layout/not-found/not-found.component';
import { ListEventComponent } from './layout/list-event/list-event.component';




  const routes: Routes = [
  
  { path:'home', component: HomeComponent},
    { path:'footer', component: FooterComponent},
  { path:'', redirectTo: 'home', pathMatch: 'full' }
  //,{path:'**', component: NotFoundComponent}
, {path:'event', component: ListEventComponent,pathMatch: 'full'} ]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {




 }
