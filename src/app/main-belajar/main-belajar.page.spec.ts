import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { MainBelajarPage } from './main-belajar.page';
import { SpeechService } from '../shared/speech.service';
import { SharedModule } from '../shared/shared.module';
import { RouterTestingModule } from '@angular/router/testing';

describe('MainBelajarPage', () => {
  let component: MainBelajarPage;
  let fixture: ComponentFixture<MainBelajarPage>;
  let speechSpy: jasmine.SpyObj<SpeechService>;

  beforeEach(waitForAsync(() => {
    speechSpy = jasmine.createSpyObj('SpeechService', ['speak']);

    TestBed.configureTestingModule({
      declarations: [MainBelajarPage],
      imports: [IonicModule.forRoot(), RouterTestingModule, SharedModule],
      providers: [{ provide: SpeechService, useValue: speechSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(MainBelajarPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start at menu', () => {
    expect(component.activeGame).toBe('menu');
  });

  it('openGame() should switch activeGame to color', () => {
    component.openGame('color');
    expect(component.activeGame).toBe('color');
  });

  it('backToMenu() should return to menu', () => {
    component.activeGame = 'tebak';
    component.backToMenu();
    expect(component.activeGame).toBe('menu');
  });

  it('guessColor() correct answer increments score', () => {
    component.initColorGame();
    const correct = component.targetColor;
    component.guessColor(correct);
    expect(component.score).toBe(1);
  });

  it('guessColor() wrong answer does not increment score', () => {
    component.initColorGame();
    const wrong = component.colorPairs.find(c => c.name !== component.targetColor.name)!;
    component.guessColor(wrong);
    expect(component.score).toBe(0);
  });

  it('initMemoryGame() should create 12 cards (6 pairs)', () => {
    component.initMemoryGame();
    expect(component.memoryCards.length).toBe(12);
  });

  it('flipCard() should flip a card', () => {
    component.initMemoryGame();
    const card = component.memoryCards[0];
    expect(card.flipped).toBeFalse();
    component.flipCard(card);
    expect(card.flipped).toBeTrue();
  });

  it('getUnplacedItems() returns items with null slot', () => {
    component.initDragGame();
    expect(component.getUnplacedItems().length).toBe(3);
  });
});
