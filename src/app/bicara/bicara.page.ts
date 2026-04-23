import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SpeechService } from '../shared/speech.service';

interface VocabItem {
  label: string;
  icon: string;
  color: string;
}

interface Category {
  label: string;
  icon: string;
  color: string;
  items: VocabItem[];
}

@Component({
  selector: 'app-bicara',
  templateUrl: 'bicara.page.html',
  styleUrls: ['bicara.page.scss'],
})
export class BicaraPage {
  // Step: 'intent' | 'category' | 'items'
  step: 'intent' | 'category' | 'items' = 'intent';

  intentLabel: string = '';
  intentText: string = '';
  selectedCategory: Category | null = null;
  selectedItems: VocabItem[] = [];
  sentence: string = '';
  bouncing: { [key: string]: boolean } = {};

  intents = [
    { label: 'Aku MAU', icon: '✅', color: 'green', text: 'Aku mau' },
    { label: 'Aku TIDAK MAU', icon: '❌', color: 'pink', text: 'Aku tidak mau' },
  ];

  categories: Category[] = [
    {
      label: 'Makan & Minum',
      icon: '🍔',
      color: 'orange',
      items: [
        { label: 'Makan', icon: '🍽️', color: 'orange' },
        { label: 'Minum', icon: '🥤', color: 'blue' },
        { label: 'Nasi', icon: '🍚', color: 'yellow' },
        { label: 'Roti', icon: '🍞', color: 'orange' },
        { label: 'Susu', icon: '🥛', color: 'blue' },
        { label: 'Buah', icon: '🍎', color: 'pink' },
        { label: 'Snack', icon: '🍪', color: 'yellow' },
        { label: 'Air', icon: '💧', color: 'blue' },
      ]
    },
    {
      label: 'Kebutuhan',
      icon: '🚽',
      color: 'blue',
      items: [
        { label: 'ke Toilet', icon: '🚽', color: 'blue' },
        { label: 'Istirahat', icon: '😴', color: 'purple' },
        { label: 'Mandi', icon: '🛁', color: 'blue' },
        { label: 'Tidur', icon: '🛏️', color: 'purple' },
        { label: 'Ganti Baju', icon: '👕', color: 'green' },
        { label: 'Sikat Gigi', icon: '🪥', color: 'pink' },
      ]
    },
    {
      label: 'Aktivitas',
      icon: '🎮',
      color: 'green',
      items: [
        { label: 'Main', icon: '🎮', color: 'green' },
        { label: 'Belajar', icon: '📚', color: 'yellow' },
        { label: 'Nonton', icon: '📺', color: 'blue' },
        { label: 'Jalan-jalan', icon: '🚶', color: 'orange' },
        { label: 'Menggambar', icon: '🎨', color: 'pink' },
        { label: 'Musik', icon: '🎵', color: 'purple' },
        { label: 'Olahraga', icon: '⚽', color: 'green' },
      ]
    },
    {
      label: 'Orang',
      icon: '👨‍👩‍👧',
      color: 'pink',
      items: [
        { label: 'Ibu', icon: '👩', color: 'pink' },
        { label: 'Ayah', icon: '👨', color: 'blue' },
        { label: 'Guru', icon: '👩‍🏫', color: 'yellow' },
        { label: 'Teman', icon: '🧒', color: 'green' },
        { label: 'Dokter', icon: '👨‍⚕️', color: 'blue' },
        { label: 'Kakak', icon: '🧑', color: 'orange' },
      ]
    },
    {
      label: 'Tempat',
      icon: '📍',
      color: 'yellow',
      items: [
        { label: 'ke Rumah', icon: '🏠', color: 'yellow' },
        { label: 'ke Sekolah', icon: '🏫', color: 'green' },
        { label: 'ke Taman', icon: '🌳', color: 'green' },
        { label: 'ke Kamar', icon: '🛏️', color: 'purple' },
        { label: 'ke Dapur', icon: '🍳', color: 'orange' },
        { label: 'Rumah Sakit', icon: '🏥', color: 'blue' },
      ]
    },
    {
      label: 'Perasaan',
      icon: '💛',
      color: 'purple',
      items: [
        { label: 'Sakit', icon: '🤕', color: 'pink' },
        { label: 'Panas', icon: '🥵', color: 'orange' },
        { label: 'Dingin', icon: '🥶', color: 'blue' },
        { label: 'Gatal', icon: '😣', color: 'yellow' },
        { label: 'Lapar', icon: '😋', color: 'orange' },
        { label: 'Haus', icon: '😫', color: 'blue' },
      ]
    },
  ];

  constructor(private router: Router, private speech: SpeechService) {}

  selectIntent(intent: any) {
    this.intentLabel = intent.label;
    this.intentText = intent.text;
    this.selectedItems = [];
    this.sentence = intent.text;
    this.triggerBounce('intent_' + intent.text);
    this.speech.speak(intent.text);
    this.step = 'category';
  }

  selectCategory(cat: Category) {
    this.selectedCategory = cat;
    this.triggerBounce('cat_' + cat.label);
    this.speech.speak(cat.label);
    this.step = 'items';
  }

  selectItem(item: VocabItem) {
    this.triggerBounce('item_' + item.label);
    this.sentence = this.intentText + ' ' + item.label.toLowerCase();
    this.speech.speak(this.sentence);
  }

  speakSentence() {
    if (this.sentence) {
      this.speech.speak(this.sentence);
    }
  }

  clearSentence() {
    this.sentence = '';
    this.step = 'intent';
    this.selectedCategory = null;
    this.selectedItems = [];
    this.intentText = '';
    this.intentLabel = '';
  }

  goBack() {
    if (this.step === 'items') {
      this.step = 'category';
    } else if (this.step === 'category') {
      this.step = 'intent';
      this.sentence = '';
    }
  }

  triggerBounce(key: string) {
    this.bouncing[key] = true;
    setTimeout(() => (this.bouncing[key] = false), 400);
  }

  goHome() {
    this.router.navigate(['/home']);
  }
}
