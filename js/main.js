'use strict';



function menu() {
  let choice;
  do {
    choice = prompt(
`Оберіть завдання:
 1 - Вік користувача
 2 - Символ по цифрі
 3 - Сума діапазону
 4 - НСД двох чисел
 5 - Дільники числа
 6 - Паліндром (5 цифр)
 7 - Знижка
 8 - Статистика по 10 числах
 9 - Дні тижня
0 - Вихід`);

    switch (choice) {
      case "1": {
        let age = parseInt(prompt("Введіть ваш вік:"));
        if (isNaN(age) || age < 0) {
          alert("Некоректні дані!");
        } else if (age <= 11) alert("Ви дитина");
        else if (age <= 17) alert("Ви підліток");
        else if (age <= 59) alert("Ви дорослий");
        else alert("Ви пенсіонер");
        break;
      }

      case "2": {
        let num = parseInt(prompt("Введіть число від 0 до 9:"));
        let symbols = [")", "!", "@", "#", "$", "%", "^", "&", "*", "("];
        if (isNaN(num) || num < 0 || num > 9) {
          alert("Некоректне число!");
        } else {
          alert("Ваш символ: " + symbols[num]);
        }
        break;
      }

      case "3": {
        let start = parseInt(prompt("Введіть початок діапазону:"));
        let end = parseInt(prompt("Введіть кінець діапазону:"));
        let sum = 0;
        for (let i = start; i <= end; i++) sum += i;
        alert("Сума чисел: " + sum);
        break;
      }

      case "4": {
        let a = parseInt(prompt("Введіть перше число:"));
        let b = parseInt(prompt("Введіть друге число:"));
        function gcd(x, y) {
          while (y !== 0) {
            let temp = y;
            y = x % y;
            x = temp;
          }
          return x;
        }
        alert("НСД: " + gcd(a, b));
        break;
      }

      case "5": {
        let number = parseInt(prompt("Введіть число:"));
        let divisors = "";
        for (let i = 1; i <= number; i++) {
          if (number % i === 0) divisors += i + " ";
        }
        alert("Дільники числа: " + divisors);
        break;
      }

      case "6": {
        let numPal = prompt("Введіть п'ятизначне число:");
        if (numPal.length === 5 && numPal === numPal.split("").reverse().join("")) {
          alert("Це паліндром!");
        } else {
          alert("Не паліндром.");
        }
        break;
      }

      case "7": {
        let amount = parseFloat(prompt("Введіть суму покупки:"));
        let discount = 0;
        if (amount >= 200 && amount < 300) discount = 3;
        else if (amount >= 300 && amount < 500) discount = 5;
        else if (amount >= 500) discount = 7;
        let finalAmount = amount - (amount * discount / 100);
        alert("Сума зі знижкою: " + finalAmount.toFixed(2));
        break;
      }

      case "8": {
        let positives = 0, negatives = 0, zeros = 0, even = 0, odd = 0;
        for (let i = 0; i < 10; i++) {
          let n = parseInt(prompt(`Введіть число ${i+1}:`));
          if (n > 0) positives++;
          else if (n < 0) negatives++;
          else zeros++;
          if (n % 2 === 0) even++;
          else odd++;
        }
        alert(`
Додатні: ${positives}
Від'ємні: ${negatives}
Нулі: ${zeros}
Парні: ${even}
Непарні: ${odd}`);
        break;
      }

      case "9": {
        let days = ["Понеділок", "Вівторок", "Середа", "Четвер", "П’ятниця", "Субота", "Неділя"];
        let i = 0;
        do {
          if (i === days.length) i = 0;
        } while (confirm(days[i++] + ". Хочеш побачити наступний день?"));
        break;
      }
    }
  } while (choice !== "0");
}

menu();
