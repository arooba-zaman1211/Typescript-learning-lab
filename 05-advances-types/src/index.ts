let response: any = 2

// when we are waiting for response and use any for this case
// we need to assure that the response type will be number or any type 
// that way it gives suggestions for specific type 
let numericlength:number = (response as number)

// defining a type 
type Book = {
    name : string
}

// creating json string
let bookString = '{"name" : "DDIA"}'

// json parse converts string into js object
// as book is type assertion 
// telling ts that the object has this structure 
let bookObject = JSON.parse(bookString) as Book

console.log(bookObject)

// we are making it use the value as this type we are telling u 
//const inputElements = document.getElementById("username") as HTMLInputElement

let value:any 
value =[1, 2, 3]
//value.toUpperCase()

let newValue:unknown
newValue =[1 ,2 ,3]
newValue = "chai"
if (typeof newValue === "string"){
    console.log(newValue.toUpperCase());
}else {
    console.log(newValue)
}

// try catch
// here we need to check type of data in error for ts to accept it 
try {

}catch (error){
    if (error instanceof Error){
        console.log(error.message);
    }
}

// also assertion
const data:string = "hello world"
const strData:string = data as string

// never 
type Role = "admin" | "user"

// void means i dont care what i return
function redirectBasedOnRole( role:Role) : void{
    if ( role === "admin"){
        console.log("redirecting to admin page")
        return
    }
    if ( role === "user"){
        console.log("redirecting to user page")
        return
    }
    role;
}

// like server which never ends
function neverReturn():never{
    while(true){}
}