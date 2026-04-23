import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { RouterTestingModule } from '@angular/router/testing';
import { BicaraPage } from './bicara.page';
import { SpeechService } from '../shared/speech.service';
import { SharedModule } from '../shared/shared.module';

describe('BicaraPage', () => {
  let component: BicaraPage;
  let fixture: ComponentFixture<BicaraPage>;
  let speechSpy: jasmine.SpyObj<SpeechService>;

  beforeEach(waitForAsync(() => {
    speechSpy = jasmine.createSpyObj('SpeechService', ['speak']);

    TestBed.configureTestingModule({
      declarations: [BicaraPage],
      imports: [IonicModule.forRoot(), RouterTestingModule, SharedModule],
      providers: [{ provide: SpeechService, useValue: speechSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(BicaraPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start at intent step', () => {
    expect(component.step).toBe('intent');
  });

  it('selectIntent() should advance to category step', () => {
    const intent = component.intents[0];
    component.selectIntent(intent);
    expect(component.step).toBe('category');
    expect(component.intentText).toBe(intent.text);
    expect(speechSpy.speak).toHaveBeenCalledWith(intent.text);
  });

  it('selectCategory() should advance to items step', () => {
    component.selectIntent(component.intents[0]);
    const cat = component.categories[0];
    component.selectCategory(cat);
    expect(component.step).toBe('items');
    expect(component.selectedCategory).toEqual(cat);
  });

  it('selectItem() should build correct sentence and speak', () => {
    component.selectIntent(component.intents[0]); // "Aku mau"
    component.selectCategory(component.categories[0]); // Makan & Minum
    const item = component.categories[0].items[0]; // Makan
    component.selectItem(item);
    expect(component.sentence).toBe('Aku mau makan');
    expect(speechSpy.speak).toHaveBeenCalledWith('Aku mau makan');
  });

  it('goBack() from items should return to category', () => {
    component.step = 'items';
    component.goBack();
    expect(component.step).toBe('category');
  });

  it('goBack() from category should return to intent', () => {
    component.step = 'category';
    component.goBack();
    expect(component.step).toBe('intent');
  });

  it('clearSentence() should reset to intent step', () => {
    component.step = 'items';
    component.sentence = 'Aku mau makan';
    component.clearSentence();
    expect(component.step).toBe('intent');
    expect(component.sentence).toBe('');
  });

  it('should have 6 categories', () => {
    expect(component.categories.length).toBe(6);
  });
});
