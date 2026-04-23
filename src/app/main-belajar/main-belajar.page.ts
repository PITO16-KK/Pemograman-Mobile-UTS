import { Component } from '@angular/core';
import { SpeechService } from '../shared/speech.service';

type GameId = 'menu' | 'color' | 'tebak' | 'memory' | 'drag';

interface ColorPair {
  name: string;
  color: string;
}

interface TebakItem {
  icon: string;
  label: string;
  options: string[];
}

interface MemoryCard {
  id: number;
  pairId: number;
  icon: string;
  flipped: boolean;
  matched: boolean;
}

@Component({
  selector: 'app-main-belajar',
  templateUrl: 'main-belajar.page.html',
  styleUrls: ['main-belajar.page.scss'],
})
export class MainBelajarPage {
  activeGame: GameId = 'menu';
  score = 0;
  feedbackMsg = '';
  feedbackColor = '';
  showFeedback = false;

  games = [
    { id: 'color' as GameId, label: 'Cocokkan Warna', icon: '🎨', color: 'pink', desc: 'Pilih warna yang sama!' },
    { id: 'tebak' as GameId, label: 'Tebak Gambar', icon: '🐶', color: 'blue', desc: 'Hewan apa ini?' },
    { id: 'memory' as GameId, label: 'Memory Card', icon: '🧠', color: 'purple', desc: 'Ingat & temukan pasangannya!' },
    { id: 'drag' as GameId, label: 'Drag & Drop', icon: '🖐️', color: 'green', desc: 'Susun gambarnya!' },
  ];

  // --- Color Match Game ---
  colorPairs: ColorPair[] = [
    { name: 'Merah', color: '#FF8A80' },
    { name: 'Biru', color: '#80D8FF' },
    { name: 'Hijau', color: '#B9F6CA' },
    { name: 'Kuning', color: '#FFFF8D' },
    { name: 'Ungu', color: '#EA80FC' },
    { name: 'Jingga', color: '#FFD180' },
  ];
  targetColor: ColorPair = this.colorPairs[0];
  shuffledColors: ColorPair[] = [];

  // --- Tebak Gambar ---
  tebakItems: TebakItem[] = [
    { icon: '🐶', label: 'Anjing', options: ['Kucing', 'Anjing', 'Sapi', 'Kuda'] },
    { icon: '🍎', label: 'Apel', options: ['Jeruk', 'Pisang', 'Apel', 'Mangga'] },
    { icon: '🚗', label: 'Mobil', options: ['Motor', 'Mobil', 'Sepeda', 'Bus'] },
    { icon: '🌸', label: 'Bunga', options: ['Pohon', 'Bunga', 'Rumput', 'Daun'] },
    { icon: '🏠', label: 'Rumah', options: ['Sekolah', 'Kantor', 'Rumah', 'Toko'] },
    { icon: '🐱', label: 'Kucing', options: ['Kucing', 'Anjing', 'Kelinci', 'Harimau'] },
  ];
  currentTebakIdx = 0;
  tebakAnswered = false;
  tebakCorrect = false;
  shuffledOptions: string[] = [];

  // --- Memory Card ---
  memoryCards: MemoryCard[] = [];
  flippedCards: MemoryCard[] = [];
  memoryLocked = false;
  memoryPairs = ['🍎', '🐶', '🌸', '🚗', '⭐', '🎈'];

  // --- Drag & Drop ---
  dragItems = [
    { id: 1, icon: '🐱', label: 'Kucing', slot: null as number | null },
    { id: 2, icon: '🐶', label: 'Anjing', slot: null as number | null },
    { id: 3, icon: '🐰', label: 'Kelinci', slot: null as number | null },
  ];
  dragSlots = [
    { id: 1, label: 'Hewan 1', item: null as any },
    { id: 2, label: 'Hewan 2', item: null as any },
    { id: 3, label: 'Hewan 3', item: null as any },
  ];
  draggingItem: any = null;

  constructor(private speech: SpeechService) {}

  openGame(gameId: GameId) {
    this.activeGame = gameId;
    this.score = 0;
    this.hideFeedback();
    if (gameId === 'color') this.initColorGame();
    if (gameId === 'tebak') this.initTebakGame();
    if (gameId === 'memory') this.initMemoryGame();
    if (gameId === 'drag') this.initDragGame();
  }

  backToMenu() {
    this.activeGame = 'menu';
    this.hideFeedback();
  }

  showFeedbackMsg(msg: string, color: string, speak?: string) {
    this.feedbackMsg = msg;
    this.feedbackColor = color;
    this.showFeedback = true;
    if (speak) this.speech.speak(speak);
    setTimeout(() => this.hideFeedback(), 2500);
  }

  hideFeedback() {
    this.showFeedback = false;
  }

  // ---- Color Match ----
  initColorGame() {
    const idx = Math.floor(Math.random() * this.colorPairs.length);
    this.targetColor = this.colorPairs[idx];
    this.shuffledColors = [...this.colorPairs].sort(() => Math.random() - 0.5);
  }

  guessColor(c: ColorPair) {
    if (c.name === this.targetColor.name) {
      this.score++;
      this.showFeedbackMsg('🎉 Benar! Hebat!', 'green', 'Benar! Hebat sekali!');
      setTimeout(() => this.initColorGame(), 1200);
    } else {
      this.showFeedbackMsg('❌ Coba lagi ya!', 'pink', 'Coba lagi ya!');
    }
  }

  // ---- Tebak Gambar ----
  initTebakGame() {
    this.currentTebakIdx = Math.floor(Math.random() * this.tebakItems.length);
    this.tebakAnswered = false;
    this.tebakCorrect = false;
    const item = this.tebakItems[this.currentTebakIdx];
    this.shuffledOptions = [...item.options].sort(() => Math.random() - 0.5);
    this.speech.speak('Gambar apa ini?');
  }

  guessTebak(option: string) {
    if (this.tebakAnswered) return;
    this.tebakAnswered = true;
    const correct = option === this.tebakItems[this.currentTebakIdx].label;
    this.tebakCorrect = correct;
    if (correct) {
      this.score++;
      this.showFeedbackMsg('🎉 Benar! ' + option + '!', 'green', 'Benar! ' + option);
      setTimeout(() => this.initTebakGame(), 1500);
    } else {
      this.showFeedbackMsg('❌ Ini adalah ' + this.tebakItems[this.currentTebakIdx].label, 'pink',
        'Ini adalah ' + this.tebakItems[this.currentTebakIdx].label);
      setTimeout(() => this.initTebakGame(), 2000);
    }
  }

  // ---- Memory Card ----
  initMemoryGame() {
    const icons = [...this.memoryPairs, ...this.memoryPairs];
    this.memoryCards = icons
      .sort(() => Math.random() - 0.5)
      .map((icon, i) => ({
        id: i,
        pairId: this.memoryPairs.indexOf(icon),
        icon,
        flipped: false,
        matched: false,
      }));
    this.flippedCards = [];
    this.memoryLocked = false;
  }

  flipCard(card: MemoryCard) {
    if (this.memoryLocked || card.flipped || card.matched) return;
    card.flipped = true;
    this.flippedCards.push(card);
    this.speech.speak(card.icon);

    if (this.flippedCards.length === 2) {
      this.memoryLocked = true;
      const [a, b] = this.flippedCards;
      if (a.pairId === b.pairId) {
        a.matched = b.matched = true;
        this.score++;
        this.flippedCards = [];
        this.memoryLocked = false;
        const allMatched = this.memoryCards.every(c => c.matched);
        if (allMatched) {
          this.showFeedbackMsg('🏆 Selesai! Luar Biasa!', 'yellow', 'Selesai! Luar biasa!');
        }
      } else {
        setTimeout(() => {
          a.flipped = b.flipped = false;
          this.flippedCards = [];
          this.memoryLocked = false;
        }, 900);
      }
    }
  }

  // ---- Drag & Drop ----
  initDragGame() {
    this.dragSlots = this.dragSlots.map(s => ({ ...s, item: null }));
    this.dragItems = this.dragItems.map(i => ({ ...i, slot: null }));
    this.draggingItem = null;
  }

  startDrag(item: any) {
    this.draggingItem = item;
  }

  dropToSlot(slot: any) {
    if (!this.draggingItem) return;
    // Remove from previous slot
    this.dragSlots.forEach(s => { if (s.item?.id === this.draggingItem.id) s.item = null; });
    slot.item = this.draggingItem;
    this.draggingItem.slot = slot.id;
    this.speech.speak(this.draggingItem.label);
    this.draggingItem = null;
    const filled = this.dragSlots.every(s => s.item !== null);
    if (filled) {
      this.score = 3;
      this.showFeedbackMsg('🎉 Hebat! Semua sudah terpasang!', 'green', 'Hebat! Semua sudah terpasang!');
    }
  }

  getUnplacedItems() {
    return this.dragItems.filter(i => i.slot === null);
  }
}
