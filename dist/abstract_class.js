class Vehicle {
    start() {
        console.log("Starting Vehicles");
    }
    getMyWheels() {
        console.log(`This vehicle has ${this.wheels} wheels`);
    }
}
class Car extends Vehicle {
    wheels = 4;
}
class MotoeCycle extends Vehicle {
    wheels = 2;
}
let car = new Car();
console.log(car.wheels);
car.start();
car.getMyWheels();
let motorCycle = new MotoeCycle();
console.log(motorCycle.wheels);
motorCycle.start();
motorCycle.getMyWheels();
export {};
