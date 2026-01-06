import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EventsRoutingModule } from './events-routing.module';
import { EventsComponent } from './events.component';
import { EventDetailComponent } from './pages/event-detail/event-detail.component';
import { EventCardComponent } from './components/event-card/event-card.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { ListEventComponent } from './pages/list-event/list-event.component';


@NgModule({
  declarations: [
    EventsComponent,
    EventDetailComponent,
    ListEventComponent,
    EventCardComponent,
    SearchBarComponent
  ],
  imports: [
    CommonModule,
    EventsRoutingModule
  ],
    exports: [
    EventCardComponent   // si tu veux l’utiliser dans un autre module
  ]
})
export class EventsModule { }
