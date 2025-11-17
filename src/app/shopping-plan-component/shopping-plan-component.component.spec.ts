import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingPlanComponentComponent } from './shopping-plan-component.component';

describe('ShoppingPlanComponentComponent', () => {
  let component: ShoppingPlanComponentComponent;
  let fixture: ComponentFixture<ShoppingPlanComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoppingPlanComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShoppingPlanComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
