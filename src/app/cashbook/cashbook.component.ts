import { Component } from '@angular/core';

@Component({
  selector: 'app-cashbook',
  imports: [],
  templateUrl: './cashbook.component.html',
  styleUrl: './cashbook.component.css'
})
export class CashbookComponent {
  selectDate: Date = new Date(); // в начале сегодняшная дата

  readonly weekdays = [ "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday" ]

  readonly monthNames = [ "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ]

  selectNextDate() {
    this.selectDate = new Date(
      this.selectDate.getTime() - 24 * 60 * 60 * 1000
    );
  }

  selectPreviousDate() {
    this.selectDate = new Date(
      this.selectDate.getTime() + 24 * 60 * 60 * 1000 // increase by one day
    );
  }

}
