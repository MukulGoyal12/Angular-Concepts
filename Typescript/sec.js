"use strict";
function readAsset(a) {
    console.log(a.name);
}
readAsset({ name: "Mukul", type: "Man" });
function showVehicle(v) {
    console.log(`make:${v.make} model:${v.model} year:${v.year} `);
}
showVehicle({ make: "Honda",
    model: "2024",
    year: 2026 });
