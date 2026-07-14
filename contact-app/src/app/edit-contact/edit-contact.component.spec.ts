import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { EditContactComponent } from './edit-contact.component';

describe('EditContactComponent', () => {
  let component: EditContactComponent;
  let fixture: ComponentFixture<EditContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditContactComponent ],
      imports: [FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the existing group in the select when a contact already has one', () => {
    component.contact = { groupId: '2' };
    component.allGroups = [
      { id: '1', name: 'Family' },
      { id: '2', name: 'Friends' }
    ];

    fixture.detectChanges();

    const select = fixture.nativeElement.querySelector('select[name="groupId"]') as HTMLSelectElement;
    expect(select.value).toBe('2');
  });
});
