///// Objects 

const chai ={
    name: "Masla chai",
    price : 20,
    isHot : true
}

// declaring object type

let tea :{
    name : string;
    price : number;
    isHot : boolean
}

tea = {
    name: "Ginger Tea",
    price : 20,
    isHot : true
}

// aliase 

type Tea ={
    name : string;
    price : number;
    ingretients: string[]
}

const adrakChai : Tea ={
    name : "Adrak chai",
    price : 25,
    ingretients : ["giner", "tea leaves"]
}

// duck typing : if we give more parameter its ok but less is an error 

type Cup = {size : string};
let smallCup : Cup = {size : "200ml"}

let bigCup = {size : "500ml", material : "steel"}
smallCup = bigCup
console.log(smallCup)

type Brew = {brewTime : number }
const coffee = {brewTime : 5 , beans :"Arabica"}
const chaiBrew:Brew  = coffee

// less 

type User ={
    username: string;
    password : string
}

//const u: User ={ username: "Ssdj"} error code 

// splitting data types 

type Item ={
    name : string;
    quantity : number
}
type Address = {
    street : string;
    pin : number 
}

type Order ={
    id: string;
    item : Item[]; // we are using the type defined above for code clarity
    address : Address
}

// we can change how we use this type using a special function
// which can make all the options optional
type Chai ={
    name : string;
    price : number;
    isHot : boolean
}

const updateChai = (updates : Partial<Chai>)=>{
    console.log("updating chai with", updates)
}

updateChai({price: 25}) // result : updating chai with { price: 25 }

//here we need all required even if data type define it optional 

type ChaiOrder ={
    name?: string;
    quantity?: number 
}

const placeOrder = (order : Required<ChaiOrder>)=>{
    console.log(order)
}

// pick: here we pick elements from datatypes 

type Chai2 ={
    name : string;
    price : number;
    isHot: boolean;
    ingredients : string []
}

type BasicChaiInfo = Pick<Chai2, "name" | "price">;

const chaiInfo: BasicChaiInfo ={
    name : "Lemon Tea",
    price : 54
}

// ommit : here we remove any value 

type ChaiNew ={
    name : string;
    price : number;
    isHot: boolean;
    secretingredients : string 
}

type PublicChai = Omit<Chai, "secretingredients">;


///////// Functions ////////////////////////

function makeChai(type: string, cups: number){
    console.log(`Making ${type} cups of ${cups}`)
}

makeChai("Ginger",2)

// here we define the return datatype 

function getChaiPrice(): number{
    return 25;
}

function makeOrder(order: string):string | null{
    if(!order) return null
    return order
}

// returns no value 
function logChain(): void{
    console.log("nothing")
}

// we gave a default value if nothing then use this 
function orderChai(type?: string, name : string = "Masla"){
    console.log("isdfy")
}

function createChai ( order : {type : string; sugar: number}):number{
    return 6
}