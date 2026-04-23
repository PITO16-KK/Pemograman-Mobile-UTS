import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { RouterTestingModule } from '@angular/router/testing';
import { HomePage } from './home.page';
import { SpeechService } from '../shared/speech.service';
import { SharedModule } from '../shared/shared.module';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let speechSpy: jasmine.SpyObj<SpeechService>;

  beforeEach(waitForAsync(() => {
    speechSpy = jasmine.createSpyObj('SpeechService', ['speak']);

    TestBed.configureTestingModule({
      declarations: [HomePage],
      imports: [IonicModule.forRoot(), RouterTestingModule, SharedModule],
      providers: [{ provide: SpeechService, useValue: speechSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 6 menu items', () => {
    expect(component.menuItems.length).toBe(6);
  });

  it('should call speech.speak when navigate is called', () => {
    const item = component.menuItems[0];
    component.navigate(item, 0);
    expect(speechSpy.speak).toHaveBeenCalledWith(item.speech);
  });

  it('should render menu cards in DOM', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('.bk-card');
    expect(cards.length).toBe(6);
  });
});
