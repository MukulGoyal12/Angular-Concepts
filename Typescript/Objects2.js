"use strict";
class Patient {
    id;
    name = 'Mukul';
    age;
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
    show() {
        console.log(`${this.id} ${this.name} ${this.age}`);
    }
}
let p = new Patient(1, 'Mukul', 45);
p.show();
class Rogi {
    id;
    name;
    age;
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
    show() {
        console.log(`${this.id} ${this.name} ${this.age}`);
    }
}
let p2 = new Rogi(2, 'Mukul', 20);
p2.show();
