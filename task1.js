// Create a TypeScript program that calculates the area of a rectangle using type annotations
var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.area = function () {
        return this.width * this.height;
    };
    return Rectangle;
}());
var rectangle = new Rectangle(5, 10);
console.log("The area of rectangle is:", rectangle.area());
// Write a function that takes a variable number of arguments 
// (using rest parameters) and returns their sum
function sum() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    var sum = 0;
    for (var _a = 0, numbers_1 = numbers; _a < numbers_1.length; _a++) {
        var element = numbers_1[_a];
        sum += element;
    }
    return sum;
}
console.log(sum(1, 2, 3));
// Create an enum for days of the week and print the current day
var DaysOftheWeek;
(function (DaysOftheWeek) {
    DaysOftheWeek[DaysOftheWeek["Sunday"] = 0] = "Sunday";
    DaysOftheWeek[DaysOftheWeek["Monday"] = 1] = "Monday";
    DaysOftheWeek[DaysOftheWeek["Tuesday"] = 2] = "Tuesday";
    DaysOftheWeek[DaysOftheWeek["Wednesday"] = 3] = "Wednesday";
    DaysOftheWeek[DaysOftheWeek["Thursday"] = 4] = "Thursday";
    DaysOftheWeek[DaysOftheWeek["Friday"] = 5] = "Friday";
    DaysOftheWeek[DaysOftheWeek["Saturday"] = 6] = "Saturday";
})(DaysOftheWeek || (DaysOftheWeek = {}));
var currentDayIndex = new Date().getDay();
var currentDayName = DaysOftheWeek[currentDayIndex];
console.log("Today is", currentDayName);
