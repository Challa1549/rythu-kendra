import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserviewproductsComponent } from './userviewproducts.component';

describe('UserviewproductsComponent', () => {
  let component: UserviewproductsComponent;
  let fixture: ComponentFixture<UserviewproductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserviewproductsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserviewproductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
