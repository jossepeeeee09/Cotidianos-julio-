import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { schoolOutline, logOutOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonIcon, CommonModule],
})
export class HomePage implements OnInit {
  usuarioLogueado: any = { email: 'estudiante@correo.com', uid: '123' };
  perfilNoSQL: any = { nombreUsuario: 'Estudiante', rol: 'estudiante' };

  constructor() {
    addIcons({ schoolOutline, logOutOutline });
  }

  ngOnInit() {}

  cerrarSesion() {
    console.log('Cerrar sesión');
  }
}