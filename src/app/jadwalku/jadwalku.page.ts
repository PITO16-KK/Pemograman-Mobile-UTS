import { Component, OnInit, OnDestroy } from '@angular/core';
import { SpeechService } from '../shared/speech.service';

interface ScheduleItem {
  id: number;
  icon: string;
  label: string;
  time: string;
  color: string;
  done: boolean;
}

@Component({
  selector: 'app-jadwalku',
  templateUrl: 'jadwalku.page.html',
  styleUrls: ['jadwalku.page.scss'],
})
export class JadwalkuPage implements OnInit, OnDestroy {
  schedule: ScheduleItem[] = [
    { id: 1,  icon: '🌅', label: 'Bangun Tidur',  time: '05:30', color: 'yellow', done: false },
    { id: 2,  icon: '🪥', label: 'Sikat Gigi',   time: '05:45', color: 'blue',   done: false },
    { id: 3,  icon: '🛁', label: 'Mandi',         time: '06:00', color: 'blue',   done: false },
    { id: 4,  icon: '👕', label: 'Ganti Baju',   time: '06:20', color: 'purple', done: false },
    { id: 5,  icon: '🍽️', label: 'Sarapan',       time: '06:30', color: 'orange', done: false },
    { id: 6,  icon: '🎒', label: 'Pergi Sekolah', time: '07:00', color: 'green',  done: false },
    { id: 7,  icon: '📚', label: 'Belajar',       time: '07:30', color: 'yellow', done: false },
    { id: 8,  icon: '🍔', label: 'Makan Siang',   time: '12:00', color: 'orange', done: false },
    { id: 9,  icon: '🏠', label: 'Pulang',        time: '13:00', color: 'green',  done: false },
    { id: 10, icon: '😴', label: 'Tidur Siang',   time: '13:30', color: 'purple', done: false },
    { id: 11, icon: '🎮', label: 'Main',          time: '15:00', color: 'pink',   done: false },
    { id: 12, icon: '🍽️', label: 'Makan Malam',   time: '18:00', color: 'orange', done: false },
    { id: 13, icon: '🛁', label: 'Mandi Malam',   time: '19:00', color: 'blue',   done: false },
    { id: 14, icon: '📖', label: 'Baca Buku',     time: '19:30', color: 'yellow', done: false },
    { id: 15, icon: '🌙', label: 'Tidur',         time: '20:00', color: 'purple', done: false },
  ];

  currentTime = '';
  private timer: any;
  nextItem: ScheduleItem | null = null;
  showAddModal = false;
  newItemLabel = '';
  newItemTime = '';
  newItemIcon = '⭐';

  emojiOptions = ['⭐','🎨','🎵','🏃','🍎','📝','🧸','🌈','🤸','🎭'];

  constructor(private speech: SpeechService) {}

  ngOnInit() {
    this.updateTime();
    this.timer = setInterval(() => this.updateTime(), 30000);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }

  updateTime() {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    this.findNext();
  }

  findNext() {
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const upcoming = this.schedule.filter(item => {
      const [h, m] = item.time.split(':').map(Number);
      return (h * 60 + m) >= nowMin && !item.done;
    });
    this.nextItem = upcoming.length ? upcoming[0] : null;
  }

  toggleDone(item: ScheduleItem) {
    item.done = !item.done;
    if (item.done) {
      this.speech.speak('Bagus! ' + item.label + ' sudah selesai!');
    } else {
      this.speech.speak(item.label);
    }
    this.findNext();
  }

  speakItem(item: ScheduleItem, event: Event) {
    event.stopPropagation();
    this.speech.speak('Waktunya ' + item.label + ' jam ' + item.time);
  }

  resetAll() {
    this.schedule.forEach(s => s.done = false);
    this.speech.speak('Jadwal sudah direset!');
    this.findNext();
  }

  openAddModal() {
    this.showAddModal = true;
    this.newItemLabel = '';
    this.newItemTime = '';
    this.newItemIcon = '⭐';
  }

  closeAddModal() { this.showAddModal = false; }

  saveNewItem() {
    if (!this.newItemLabel || !this.newItemTime) return;
    const colors = ['yellow','blue','green','pink','purple','orange'];
    this.schedule.push({
      id: Date.now(),
      icon: this.newItemIcon,
      label: this.newItemLabel,
      time: this.newItemTime,
      color: colors[Math.floor(Math.random() * colors.length)],
      done: false,
    });
    this.schedule.sort((a, b) => a.time.localeCompare(b.time));
    this.closeAddModal();
    this.speech.speak('Kegiatan ' + this.newItemLabel + ' sudah ditambahkan!');
    this.findNext();
  }

  removeItem(id: number) {
    this.schedule = this.schedule.filter(s => s.id !== id);
    this.findNext();
  }

  getDoneCount() { return this.schedule.filter(s => s.done).length; }
}
