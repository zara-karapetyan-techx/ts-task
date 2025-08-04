// Create a TypeScript program that calculates the area of a rectangle using type annotations

class Rectangle {
    width: number;
    height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    area():number{
        return this.width*this.height;
    }
}
const rectangle = new Rectangle(5, 10);
console.log("The area of rectangle is:", rectangle.area());

// Write a function that takes a variable number of arguments 
// (using rest parameters) and returns their sum

function sum(...numbers: number[]): number {
  let sum = 0;
  for (const element of numbers) {
    sum += element;
  }
  return sum;
}
console.log(sum(1, 2, 3));          

// Create an enum for days of the week and print the current day

enum DaysOftheWeek {
  Sunday,
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday
}

const currentDayIndex = new Date().getDay();

const currentDayName = DaysOftheWeek[currentDayIndex];

console.log("Today is", currentDayName);

