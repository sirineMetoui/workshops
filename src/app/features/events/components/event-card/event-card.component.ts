import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Event } from '../../../../models/event';

@Component({
  selector: 'app-event-card',
  templateUrl: './event-card.component.html',
  styleUrls: ['./event-card.component.css']
})
export class EventCardComponent {
@Input() event!: Event;

@Output() likeClicked = new EventEmitter<Event>();

onLike(event: Event) {
  this.likeClicked.emit(event);
}
 

  dateExpire(event:Event):boolean{
  return new Date(event.date) < new Date();

}
}
