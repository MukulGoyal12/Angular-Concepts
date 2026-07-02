"use strict";
let vehicle = [1, 'car', 'Patel'];
console.log(vehicle);
let x = vehicle;
let [a, ...b] = x;
console.log(a);
console.log(b);
