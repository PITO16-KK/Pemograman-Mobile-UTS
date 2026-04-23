import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SpeechService {
  private synth = window.speechSynthesis;

  speak(text: string, lang: string = 'id-ID') {
    this.synth.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = lang;
    utt.rate = 0.85;
    utt.pitch = 1.1;
    utt.volume = 1.0;
    // Try to find Indonesian voice
    const voices = this.synth.getVoices();
    const idVoice = voices.find(v => v.lang === 'id-ID' || v.lang.startsWith('id'));
    if (idVoice) utt.voice = idVoice;
    this.synth.speak(utt);
  }

  stop() {
    this.synth.cancel();
  }
}
