import { Component } from '@angular/core';
import { Event } from '../../../../models/event';
@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css'
})
export class ListEventComponent {
events: Event[] = [
  {
    id: 1,
    title: "Angular Workshop",
    description: "Formation pratique Angular",
    date: new Date("2026-01-20"),
    place: "Tunis",
    price: 50,
    organizerId: 1,
    imageUrl: "",
    nbPlaces: 100,
    nblikes: 0
  },
  {
    id: 2,
    title: "Node.js Event",
    description: "Introduction backend",
    date: new Date("2024-12-10"),
    place: "Ariana",
    price: 40,
    organizerId: 2,
    imageUrl: "",
    nbPlaces: 80,
    nblikes: 0
  }
];
searchText: string = '';


like(event:Event){
 event.nblikes++;  
}
  searchItem: string = ' ';
 eventList: Event[] = [];
  filteredList: Event[] = [];

isExpired(event:Event):boolean{
  return new Date(event.date) < new Date();

}

 filter() {
    console.log(this.filteredList);
    return this.eventList.filter(
        (eventItem) =>
          eventItem.title
            .toLowerCase()
            .includes(this.searchItem.toLowerCase()) ||
          eventItem.place.toLowerCase().includes(this.searchItem.toLowerCase())
      );
   
  }


}
