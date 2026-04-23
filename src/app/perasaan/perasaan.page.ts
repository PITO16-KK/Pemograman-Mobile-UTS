import { Component } from '@angular/core';
import { SpeechService } from '../shared/speech.service';

interface Emotion {
  label: string;
  icon: string;
  color: string;
  speech: string;
  tips: { icon: string; text: string }[];
}

@Component({
  selector: 'app-perasaan',
  templateUrl: 'perasaan.page.html',
  styleUrls: ['perasaan.page.scss'],
})
export class PerasaanPage {
  selectedEmotion: Emotion | null = null;
  bouncing: { [key: string]: boolean } = {};
  showTips = false;

  emotions: Emotion[] = [
    {
      label: 'Senang',
      icon: '😊',
      color: 'yellow',
      speech: 'Aku sedang senang',
      tips: [
        { icon: '🎉', text: 'Ayo berbagi cerita!' },
        { icon: '🎨', text: 'Menggambar yuk!' },
        { icon: '🎵', text: 'Nyanyi bareng!' },
      ]
    },
    {
      label: 'Sedih',
      icon: '😢',
      color: 'blue',
      speech: 'Aku sedang sedih',
      tips: [
        { icon: '🫁', text: 'Tarik napas yuk...' },
        { icon: '🤗', text: 'Peluk bantal' },
        { icon: '👩', text: 'Cari ibu atau ayah' },
      ]
    },
    {
      label: 'Marah',
      icon: '😡',
      color: 'pink',
      speech: 'Aku sedang marah',
      tips: [
        { icon: '🫁', text: 'Tarik napas dalam-dalam' },
        { icon: '🦶', text: 'Injak-injak tanah' },
        { icon: '💪', text: 'Remas bola karet' },
      ]
    },
    {
      label: 'Takut',
      icon: '😨',
      color: 'purple',
      speech: 'Aku sedang takut',
      tips: [
        { icon: '🤗', text: 'Peluk orang tersayang' },
        { icon: '💡', text: 'Nyalakan lampu' },
        { icon: '🎵', text: 'Dengarkan musik lembut' },
      ]
    },
    {
      label: 'Lelah',
      icon: '😴',
      color: 'orange',
      speech: 'Aku sedang lelah',
      tips: [
        { icon: '🛏️', text: 'Istirahat sebentar' },
        { icon: '💧', text: 'Minum air putih' },
        { icon: '🌬️', text: 'Duduk santai' },
      ]
    },
    {
      label: 'Bingung',
      icon: '😕',
      color: 'green',
      speech: 'Aku sedang bingung',
      tips: [
        { icon: '🤝', text: 'Minta bantuan guru' },
        { icon: '📖', text: 'Lihat jadwal' },
        { icon: '🐸', text: 'Tidak apa-apa!' },
      ]
    },
    {
      label: 'Lapar',
      icon: '😋',
      color: 'yellow',
      speech: 'Aku sedang Lapar',
      tips: [
        { icon: '🍽️', text: 'Makan makanan yang sehat' },
        { icon: '📖', text: 'Pilih makanan yang enak' },
        { icon: '🍚', text: 'bantu ibu memasak' },
      ]
    },
    {
      label: 'Haus',
      icon: '😫',
      color: 'blue',
      speech: 'Aku sedang Haus',
      tips: [
        { icon: '🥛', text: 'Minum air putih' },
        { icon: '🥤', text: 'minuman dingin atau minuman manis' },
        { icon: '💧', text: 'minta ibu untuk ambilkan' },
      ]
    },

  ];

  constructor(private speech: SpeechService) {}

  selectEmotion(emotion: Emotion) {
    this.selectedEmotion = emotion;
    this.showTips = false;
    this.bouncing['em_' + emotion.label] = true;
    setTimeout(() => (this.bouncing['em_' + emotion.label] = false), 400);
    this.speech.speak(emotion.speech);
    setTimeout(() => (this.showTips = true), 800);
  }

  speakEmotion() {
    if (this.selectedEmotion) {
      this.speech.speak(this.selectedEmotion.speech);
    }
  }

  speakTip(tip: { icon: string; text: string }) {
    this.speech.speak(tip.text);
  }

  clearSelection() {
    this.selectedEmotion = null;
    this.showTips = false;
  }
}
