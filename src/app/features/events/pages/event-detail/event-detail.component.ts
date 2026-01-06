import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../../../../dataaccess/event.service';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.css'
})
export class EventDetailComponent {




  eventId!: number; // id de l'événement récupéré de la route
  event: any;       // l'événement sélectionné

  constructor(
    private route: ActivatedRoute,    // service Angular pour récupérer les paramètres
    private eventService: EventService
  ) {}

  ngOnInit(): void {
    // 1️⃣ Récupérer l'id depuis l'URL
    this.eventId = +this.route.snapshot.paramMap.get('id')!;

    // 2️⃣ Récupérer l'événement correspondant via le service
    this.event = this.eventService.getEventById(this.eventId);
  }


}
