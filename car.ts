// Define the Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Implement the Car class
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// Create an instance of Car
const myCar = new Car("Toyota", "Camry", 2023);

// Call the start method
myCar.start();

// Log car details to verify initialization
console.log(`Car details: ${myCar.make} ${myCar.model} ${myCar.year}`);