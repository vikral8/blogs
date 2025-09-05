import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-404',
  standalone: true,
  imports: [],
  templateUrl: './404.component.html',
  styleUrl: './404.component.css',
})

export class NotFoundComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {
    this.animateDigits();
  }

  randomNum(): number {
    return Math.floor(Math.random() * 9) + 1;
  }

  animateDigits(): void {
    let i = 0;
    const time = 30;
    const selector3 = document.querySelector('.thirdDigit') as HTMLElement;
    const selector2 = document.querySelector('.secondDigit') as HTMLElement;
    const selector1 = document.querySelector('.firstDigit') as HTMLElement;

    const loop3 = setInterval(() => {
      if (i > 40) {
        clearInterval(loop3);
        selector3.textContent = '4';
      } else {
        selector3.textContent = this.randomNum().toString();
        i++;
      }
    }, time);

    const loop2 = setInterval(() => {
      if (i > 80) {
        clearInterval(loop2);
        selector2.textContent = '0';
      } else {
        selector2.textContent = this.randomNum().toString();
        i++;
      }
    }, time);

    const loop1 = setInterval(() => {
      if (i > 100) {
        clearInterval(loop1);
        selector1.textContent = '4';
      } else {
        selector1.textContent = this.randomNum().toString();
        i++;
      }
    }, time);
  }
}
