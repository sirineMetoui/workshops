import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  constructor() { }


    private events = [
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

  getEvents() {
    return this.events;
  }

  getEventById(id: number) {
    return this.events.find(e => e.id === id);
  }
}
