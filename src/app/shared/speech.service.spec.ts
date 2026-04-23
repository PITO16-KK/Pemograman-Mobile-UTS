import { TestBed } from '@angular/core/testing';
import { SpeechService } from './speech.service';

describe('SpeechService', () => {
  let service: SpeechService;

  // Mock speechSynthesis
  const mockSynth = {
    cancel: jasmine.createSpy('cancel'),
    speak: jasmine.createSpy('speak'),
    getVoices: () => [],
  };

  beforeEach(() => {
    Object.defineProperty(window, 'speechSynthesis', {
      value: mockSynth,
      writable: true,
    });

    TestBed.configureTestingModule({});
    service = TestBed.inject(SpeechService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call cancel before speaking', () => {
    service.speak('Halo');
    expect(mockSynth.cancel).toHaveBeenCalled();
  });

  it('should call synth.speak with utterance', () => {
    service.speak('Aku mau makan');
    expect(mockSynth.speak).toHaveBeenCalled();
    const utt = mockSynth.speak.calls.mostRecent().args[0] as SpeechSynthesisUtterance;
    expect(utt.text).toBe('Aku mau makan');
    expect(utt.lang).toBe('id-ID');
  });

  it('stop() should cancel synthesis', () => {
    service.stop();
    expect(mockSynth.cancel).toHaveBeenCalled();
  });
});
