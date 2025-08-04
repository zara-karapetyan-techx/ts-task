// Task

// 1. 
    // Create an interface Person with properties like name, age, and email.
    // Implement this interface in a class Employee and add a method to display employee info

    interface Person{
        name:string;
        age:number;
        email:string
    }

    class Employee implements Person{
        name:string;
        age:number;
        email:string;

        constructor(name:string, age:number, email:string){
            this.name=name;
            this.age=age;
            this.email=email;
        }

        displayInfo(): void{
              console.log(`Employee Info {Name: ${this.name}, Age: ${this.age}, Email: ${this.email}}`);
        }
    }
    const emp = new Employee("John Doe", 30, "john.doe@example.com");
    emp.displayInfo();

// 2. 
    // Write a program that uses union types to handle different types of inputs (e.g., string or number)
    // You will hava a handleInput function that will take both string and number input, do something based on input type

    function handleInput(input:string | number):void{
        if(typeof input==="string"){
            console.log(input.toUpperCase());
        }else if(typeof input==="number"){
            console.log(input*input);
        }else{
            console.log("You entered an unsupported input type!");
        }
    }

    handleInput("Hello World");
    handleInput(42);

// 3. 
    // Create an abstract class Shape with an abstract method calculateArea()
    // Extend it with classes like Circle and Rectangle
    // Implement calculateArea in child classes

abstract class Shape{
    abstract calculateArea():number;
}

class Circle extends Shape{
    radius:number;

    constructor(radius:number){
        super();
        this.radius=radius;
    }

    calculateArea(): number {
        return Math.PI*this.radius*this.radius;
    }


}

class Rectangle extends Shape{
    width:number;
    height:number;

    constructor(width:number, height:number){
        super();
        this.width=width;
        this.height=height;
    }

    calculateArea(): number {
        return this.width*this.height;
    }
}

 const circle = new Circle(5);
 console.log(`Circle Area: ${circle.calculateArea()}`);

 const rectangle = new Rectangle(10, 20);
 console.log(`Rectangle Area: ${rectangle.calculateArea()}`);
