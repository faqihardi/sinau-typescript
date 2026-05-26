abstract class Vehicle {
    abstract wheels: number;

    start(): void {
        console.log("Starting Vehicles");
    }

    getMyWheels(): void {
        console.log(`This vehicle has ${this.wheels} wheels`);
    }
}

class Car extends Vehicle {
    wheels: number = 4
}

class MotoeCycle extends Vehicle {
    wheels: number = 2;
}

let car = new Car();
console.log(car.wheels);
car.start();
car.getMyWheels();

let motorCycle = new MotoeCycle();
console.log(motorCycle.wheels)
motorCycle.start();
motorCycle.getMyWheels()