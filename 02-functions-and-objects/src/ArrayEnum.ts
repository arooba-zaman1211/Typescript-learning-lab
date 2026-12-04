// Array

const chaiFlavours : string[] = ["Ginger", "honey"]
const chaiPrice : number[] = [10, 20]

const rating : Array<number> = [4.5, 5.0]

type Chai ={
    name : string;
    price : number
}

// array of object
const menu: Chai[] =[
    {name : "Masla", price: 15},
    {name : "Ginger", price: 60}
]

// read only array
const cities : readonly string[] = ["Lahore", "Chakwal"]

// multi dimensional arrays 
const table : number[][] = [
    [1,2,3],
    [4,5,6]
]

// tuples 

let chaiTuple : [ string, number];
chaiTuple = ["Ginger", 30]// we need to maintain the order of
// types we define and at end its just a array

let userInfo : [string, number, boolean?]
userInfo = ["Aro", 100]

// read only tuple
const location : readonly [number , number] = [29.4, 63]

// named tuples 
const chaiItems : [name: string, price: number] = ["Ginger", 30]

// enum: we restrict the choices of input and users 
enum CupSize {
    SMALL, 
    MEDIUM,
    LARGE
}

const size = CupSize.LARGE

// auto increment value in enum
// as we did not define the values other than pending the other 
// two get the incremented values 
enum Status {
    PENDING = 100,
    SERVED, // 101
    CANCELLED // 102
}

// enums are mostly used for making constants
enum ChaiType {
    MASALA = "masala",
    GINGER = "giner"
}

function makeChai(type : ChaiType){
    console.log(`Making : ${type}`)
}
// here we can send in the key values from enum 
makeChai(ChaiType.GINGER)

// its standard to keep same datatypes inside but we can do this 
// but its not standard
enum RandomEnum {
    ID = 1,
    NAME = "chai"
}

// we can make const enum
const enum Sugars {
    LOW = 1,
    MEDIUM = 2,
    HIGH = 3
}

const s = Sugars.HIGH

// tuple is array and we can eventually push values in it 
let t: [string, number ] = ["chai", 10]
t.push("extra")