import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxWizardkit } from './ngx-wizardkit';

describe('NgxWizardkit', () => {
  let component: NgxWizardkit;
  let fixture: ComponentFixture<NgxWizardkit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxWizardkit],
    }).compileComponents();

    fixture = TestBed.createComponent(NgxWizardkit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
