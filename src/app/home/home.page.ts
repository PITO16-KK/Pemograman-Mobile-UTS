import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SpeechService } from '../shared/speech.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  menuItems = [
    {
      label: 'Aku Mau Bicara',
      icon: '🗣️',
      route: '/bicara',
      color: 'blue',
      speech: 'Aku mau bicara',
    },
    {
      label: 'Perasaanku',
      icon: '😊',
      route: '/perasaan',
      color: 'pink',
      speech: 'Perasaanku',
    },
    {
      label: 'Main & Belajar',
      icon: '🎮',
      route: '/main-belajar',
      color: 'green',
      speech: 'Main dan belajar',
    },
    {
      label: 'Jadwalku',
      icon: '📅',
      route: '/jadwalku',
      color: 'yellow',
      speech: 'Jadwalku',
    },
    {
      label: 'Kebutuhanku',
      icon: '🚽',
      route: '/bicara',
      color: 'purple',
      speech: 'Kebutuhanku',
    },
    {
      label: 'Orang-Orang',
      icon: '👨‍👩‍👧',
      route: '/bicara',
      color: 'orange',
      speech: 'Orang-orang sekitarku',
    },
  ];

  bouncing: boolean[] = Array(this.menuItems.length).fill(false);

  constructor(private router: Router, private speech: SpeechService) {}

  navigate(item: any, idx: number) {
    this.speech.speak(item.speech);
    this.bouncing[idx] = true;
    setTimeout(() => {
      this.bouncing[idx] = false;
      this.router.navigate([item.route]);
    }, 400);
  }
}
