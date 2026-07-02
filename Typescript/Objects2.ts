class Patient{
    id?:number
    private name:string = 'Mukul'
    protected age?:number

    constructor(id:number,name:string,age:number){
        this.id=id
        this.name=name
        this.age=age
    }

    show(){
        console.log(`${this.id} ${this.name} ${this.age}`);
    }
}

let p1 = new Patient(1,'Mukul',45);
p1.show();


class Rogi{
    constructor(private id:number, public name:string, public age:number){}

    show(){
        console.log(`${this.id} ${this.name} ${this.age}`);
    }
}

let p2= new Rogi(2,'Mukul',20);
p2.show(); 