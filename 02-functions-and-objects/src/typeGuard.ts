//console.log("Hello World");
function getCake(kind : string | number ){
    if(typeof kind === "string"){
        return `I have a ${kind} cake`;
    } 
        return `Cake order : ${kind}`;
    
}

function getCake2(kind?:string){
    if(kind){
        return `I have a ${kind} cake`;
    } 
    return `No cake order`;
}

console.log(getCake("chocolate"));
console.log(getCake(10));

// exhaustive check
function getCake3(kind:string | number){

    if(typeof kind === "string"){
        return `I have a ${kind} cake`;
    } 
    else if(typeof kind === "number"){
        return `Cake order : ${kind}`;
    } 
    else {
        return `No cake order`;
    }
}

console.log(getCake3("chocolate"));


class Cake{
    serve(){
     console.log("Serving cake");
    }
 }
 
 class chocolateCake {
     serve(){
         console.log("Serving chocolate cake");
     }
 }
 
 function serveCake(cake: Cake | chocolateCake){
     cake.serve();
 }
 function servercake2(cake: Cake | chocolateCake){
     if (cake instanceof Cake){
         cake.serve();
     }
 }
 serveCake(new Cake());
 serveCake(new chocolateCake());
 // this here means that cake variable is of type Cake
 const cake = new Cake();

servercake2(cake);

// make types of our own
// and guarding that type aka custom type guard in ts
// whenever type is chaiOrder, it must have these three properties 

type chaiOrder = {
    type: "chai";
    name: string;
    quantity: number;
    price: number;
}

type coffeeOrder = {
    type: "coffee";
    name: string;
    quantity: number;
    price: number;
}

type Drink = coffeeOrder | chaiOrder;

// the function can receive any value in obj: any
// orderDrink -> function name
// if this function returns true, the object is chaiOrder
// this is called type predict
// The function orderDrink() checks whether an object follows 
// the structure of chaiOrder

function orderDrink(obj: any): obj is chaiOrder {
    return (
        typeof obj === "object" &&
        obj != null &&
        typeof obj.name === "string" &&
        typeof obj.quantity === "number" &&
        typeof obj.price === "number"
    );
}

function serveOrder (item: chaiOrder | string){
    if(orderDrink(item)){
        console.log( `serving ${item.name} `)
    }
    if(!orderDrink(item)){
        console.log("wrong input")
    }
}

serveOrder({type:"chai", name: "chai", quantity: 3, price:30})

function orderNew(order: Drink) {
    switch (order.type) {
        case "chai":
            return "chai";

        case "coffee":
            return "coffee";
    }
}

// still even here we are doing type narrowing 
function brew(order : chaiOrder | coffeeOrder){
    if("coffee" in order){
        console.log("This is coffee")
    }
    return console.log("not avaiable")
}

brew( {
    type: "chai",
    name: "chai",
    quantity: 2,
    price: 10,
})

console.log(orderNew({
    type: "chai",
    name: "Masala Chai",
    quantity: 3,
    price: 30
}))

function isStringArray(ar: unknown): arr is string[]{
    
}