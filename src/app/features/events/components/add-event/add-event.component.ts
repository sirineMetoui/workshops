import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrl: './add-event.component.css'
})
export class AddEventComponent implements OnInit {

  addEventForm!: FormGroup;

  constructor(private fb: FormBuilder,private router: Router) {}

  ngOnInit(): void {
  this.addEventForm = this.fb.group({

      title: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.pattern('[a-zA-Z]*')
        ]
      ],

      description: [
        '',
        [
          Validators.required,
          Validators.minLength(30)
        ]
      ],

      image: [''],   // PAS obligatoire

      price: [
        '',
        [
          Validators.required,
          Validators.pattern('^\\d+(\\.\\d+)?$')
        ]
      ],

      nbPlaces: [
        '',
        [
          Validators.required,
          Validators.pattern('^[1-9][0-9]?$|^100$')
        ]
      ],

      date: ['', Validators.required],

      available: [true, Validators.required]

    });

    };

  // onSubmit() {
  //   if (this.addEventForm.valid) {
  //     console.log(this.addEventForm.value);
  //   }
  // }
  
  onSubmit() {
    if (this.addEventForm.valid) {
      const newEvent = {
        ...this.addEventForm.value,
        id: this.generateId(), // auto-incrément
        nbLikes: 0,
        OrganizerId: 1
      };
      console.log('Nouvel événement :', newEvent);
      // Ici tu peux appeler ton service pour l'ajouter à la liste d'événements
    this.router.navigate(['/events']);
  } else {
    alert('Veuillez remplir tous les champs obligatoires.');
  }
  }

  // Fonction simple pour générer un id unique (à remplacer par back-end)
  generateId(): number {
    return Math.floor(Math.random() * 1000) + 1;
  }
events: Event[] = [];

onAddEvent() {
  if (this.addEventForm.invalid) return;

  const newEvent: Event = this.addEventForm.value;

  this.events.push(newEvent);

  this.addEventForm.reset(); // vider le formulaire après ajout
}
}
