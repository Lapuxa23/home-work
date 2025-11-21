class Vehicle {
    #fuel;
    #maxFuel;

    constructor(brand, model, maxSpeed, maxFuel) {
        this.brand = brand;
        this.model = model;
        this.maxSpeed = maxSpeed;
        this.#maxFuel = maxFuel;
        this.#fuel = 0;
        this.isRunning = false;
    }

    getFuel() {
        return this.#fuel;
    }

    refuel(amount) {
        this.#fuel = Math.min(this.#fuel + amount, this.#maxFuel);
        console.log(`${this.brand} ${this.model}: заправлено. Топливо: ${this.#fuel}/${this.#maxFuel}`);
    }

    start() {
        if (this.#fuel > 0) {
            this.isRunning = true;
            console.log(`${this.brand} ${this.model}: двигатель запущен`);
        } else {
            console.log(`${this.brand} ${this.model}: нет топлива!`);
        }
    }

    stop() {
        this.isRunning = false;
        console.log(`${this.brand} ${this.model}: двигатель остановлен`);
    }

    drive(distance) {
        if (!this.isRunning) {
            console.log(`${this.brand} ${this.model}: сначала заведите двигатель!`);
            return;
        }
        const fuelNeeded = distance / 10;
        if (this.#fuel >= fuelNeeded) {
            this.#fuel -= fuelNeeded;
            console.log(`${this.brand} ${this.model}: проехал ${distance} км. Осталось топлива: ${this.#fuel}`);
        } else {
            console.log(`${this.brand} ${this.model}: недостаточно топлива!`);
        }
    }

    getInfo() {
        return `${this.brand} ${this.model}, макс. скорость: ${this.maxSpeed} км/ч`;
    }
}


class Car extends Vehicle {
    constructor(brand, model, maxSpeed, maxFuel, doors) {
        super(brand, model, maxSpeed, maxFuel);
        this.doors = doors;
        this.passengers = 0;
    }

    addPassenger() {
        if (this.passengers < this.doors + 1) {
            this.passengers++;
            console.log(`Пассажир сел. Всего: ${this.passengers}`);
        } else {
            console.log("Машина заполнена!");
        }
    }

    removePassenger() {
        if (this.passengers > 0) {
            this.passengers--;
            console.log(`Пассажир вышел. Осталось: ${this.passengers}`);
        }
    }

    getInfo() {
        return `${super.getInfo()}, дверей: ${this.doors}`;
    }
}


class Motorcycle extends Vehicle {
    constructor(brand, model, maxSpeed, maxFuel, type) {
        super(brand, model, maxSpeed, maxFuel);
        this.type = type;
        this.helmetOn = false;
    }

    putHelmet() {
        this.helmetOn = true;
        console.log("Шлем надет");
    }

    removeHelmet() {
        this.helmetOn = false;
        console.log("Шлем снят");
    }

    start() {
        if (!this.helmetOn) {
            console.log("Сначала наденьте шлем!");
            return;
        }
        super.start();
    }

    getInfo() {
        return `${super.getInfo()}, тип: ${this.type}`;
    }
}


class Truck extends Vehicle {
    constructor(brand, model, maxSpeed, maxFuel, maxCargo) {
        super(brand, model, maxSpeed, maxFuel);
        this.maxCargo = maxCargo;
        this.currentCargo = 0;
    }

    loadCargo(weight) {
        if (this.currentCargo + weight <= this.maxCargo) {
            this.currentCargo += weight;
            console.log(`Загружено ${weight} кг. Всего: ${this.currentCargo}/${this.maxCargo} кг`);
        } else {
            console.log("Превышен лимит груза!");
        }
    }

    unloadCargo(weight) {
        this.currentCargo = Math.max(0, this.currentCargo - weight);
        console.log(`Выгружено. Осталось: ${this.currentCargo} кг`);
    }

    getInfo() {
        return `${super.getInfo()}, грузоподъёмность: ${this.maxCargo} кг`;
    }
}


const bmw = new Car("BMW", "X5", 250, 70, 4);
const yamaha = new Motorcycle("Yamaha", "R1", 299, 17, "спортбайк");
const volvo = new Truck("Volvo", "FH16", 120, 400, 20000);

console.log("=== BMW X5 ===");
console.log(bmw.getInfo());
bmw.refuel(50);
bmw.start();
bmw.addPassenger();
bmw.addPassenger();
bmw.drive(100);

console.log("\n=== Yamaha R1 ===");
console.log(yamaha.getInfo());
yamaha.refuel(15);
yamaha.start();
yamaha.putHelmet();
yamaha.start();
yamaha.drive(50);

console.log("\n=== Volvo FH16 ===");
console.log(volvo.getInfo());
volvo.refuel(300);
volvo.loadCargo(15000);
volvo.start();
volvo.drive(200);
volvo.unloadCargo(10000);