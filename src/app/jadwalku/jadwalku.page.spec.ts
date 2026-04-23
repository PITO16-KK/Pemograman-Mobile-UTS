import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { JadwalkuPage } from './jadwalku.page';
import { SpeechService } from '../shared/speech.service';
import { SharedModule } from '../shared/shared.module';
import { RouterTestingModule } from '@angular/router/testing';

describe('JadwalkuPage', () => {
  let component: JadwalkuPage;
  let fixture: ComponentFixture<JadwalkuPage>;
  let speechSpy: jasmine.SpyObj<SpeechService>;

  beforeEach(waitForAsync(() => {
    speechSpy = jasmine.createSpyObj('SpeechService', ['speak']);

    TestBed.configureTestingModule({
      declarations: [JadwalkuPage],
      imports: [IonicModule.forRoot(), RouterTestingModule, SharedModule, FormsModule],
      providers: [{ provide: SpeechService, useValue: speechSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(JadwalkuPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 15 default schedule items', () => {
    expect(component.schedule.length).toBe(15);
  });

  it('toggleDone() should mark item as done', () => {
    const item = component.schedule[0];
    component.toggleDone(item);
    expect(item.done).toBeTrue();
    expect(speechSpy.speak).toHaveBeenCalled();
  });

  it('getDoneCount() should count done items correctly', () => {
    component.schedule[0].done = true;
    component.schedule[1].done = true;
    expect(component.getDoneCount()).toBe(2);
  });

  it('resetAll() should set all done to false', () => {
    component.schedule.forEach(s => (s.done = true));
    component.resetAll();
    expect(component.getDoneCount()).toBe(0);
  });

  it('saveNewItem() should add item to schedule', () => {
    const before = component.schedule.length;
    component.newItemLabel = 'Minum Obat';
    component.newItemTime = '08:00';
    component.newItemIcon = '💊';
    component.saveNewItem();
    expect(component.schedule.length).toBe(before + 1);
    expect(component.schedule.some(s => s.label === 'Minum Obat')).toBeTrue();
  });

  it('saveNewItem() should NOT add if label or time missing', () => {
    const before = component.schedule.length;
    component.newItemLabel = '';
    component.newItemTime = '';
    component.saveNewItem();
    expect(component.schedule.length).toBe(before);
  });

  it('removeItem() should remove correct item', () => {
    const id = component.schedule[0].id;
    component.removeItem(id);
    expect(component.schedule.some(s => s.id === id)).toBeFalse();
  });
});
