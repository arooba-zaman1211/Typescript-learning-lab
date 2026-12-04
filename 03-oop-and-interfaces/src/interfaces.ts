// Interfaces : for giving shape to objects 

interface Chai {
    flavor : string
    price : number 
}

const masala:Chai ={
    flavor : "masla",
    price : 30
}

interface Shop {
    readonly id : number 
    name : string
}

const s:Shop = {id : 1, name :"Chai"}
// s.id = 2 error cause its readonly 

// interfaces for shaping not adding data

interface DiscountCalculator{
    (price : number): number // the additonal number is expected as return type
}

const apply50: DiscountCalculator = (p) => p*0.5

interface TeaMachine {
    start(): void;
    stop(): void 
}

const machine : TeaMachine = {
    start(){
        console.log("start")
    },
    stop(){
        console.log("Stop")
    }
}

// index signature 
interface ChaiRatings {
    [flavour : string] : number 
    // chai rating could be chai type and then rating in numbers
}

const ratings : ChaiRatings ={
    masla : 4.6,
    ginger : 4.9
}

// we can use same name interfaces many time but properties are merged at end
interface User {
    name : string
}

interface User{
    age : number 
}

const u : User ={
    name :"aro",
    age: 54
}

//extending interfaces 

interface A {a : string}
interface B {b : string }

interface C extends A , B{}