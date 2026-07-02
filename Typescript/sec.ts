interface Asset{
    name:string,
    type:string
}

interface PropertyAsset extends Asset{
    location:string
}

function readAsset(a:Asset):void{
    console.log(a.name);
}

readAsset({name:"Mukul",type:"Man"})


type Vehicle = {
    make:string,
    model:string,
    year:number
}

function showVehicle(v:Vehicle){
    console.log(`make:${v.make} model:${v.model} year:${v.year} `)
}

showVehicle({make:"Honda",
    model:"2024",
    year:2026})


type Car = Vehicle & {
    doors:number
}