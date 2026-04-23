import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { PerasaanPage } from './perasaan.page';
import { SpeechService } from '../shared/speech.service';
import { SharedModule } from '../shared/shared.module';
import { RouterTestingModule } from '@angular/router/testing';

describe('PerasaanPage', () => {
  let component: PerasaanPage;
  let fixture: ComponentFixture<PerasaanPage>;
  let speechSpy: jasmine.SpyObj<SpeechService>;

  beforeEach(waitForAsync(() => {
    speechSpy = jasmine.createSpyObj('SpeechService', ['speak']);

    TestBed.configureTestingModule({
      declarations: [PerasaanPage],
      imports: [IonicModule.forRoot(), RouterTestingModule, SharedModule],
      providers: [{ provide: SpeechService, useValue: speechSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(PerasaanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 6 emotions', () => {
    expect(component.emotions.length).toBe(6);
  });

  it('selectEmotion() should set selectedEmotion and speak', () => {
    const em = component.emotions[0]; // Senang
    component.selectEmotion(em);
    expect(component.selectedEmotion).toEqual(em);
    expect(speechSpy.speak).toHaveBeenCalledWith(em.speech);
  });

  it('clearSelection() should reset state', () => {
    component.selectedEmotion = component.emotions[0];
    component.showTips = true;
    component.clearSelection();
    expect(component.selectedEmotion).toBeNull();
    expect(component.showTips).toBeFalse();
  });

  it('speakEmotion() should speak when emotion is selected', () => {
    component.selectedEmotion = component.emotions[1]; // Sedih
    component.speakEmotion();
    expect(speechSpy.speak).toHaveBeenCalledWith('Aku sedang sedih');
  });

  it('each emotion should have tips', () => {
    component.emotions.forEach(em => {
      expect(em.tips.length).toBeGreaterThan(0);
    });
  });
});
