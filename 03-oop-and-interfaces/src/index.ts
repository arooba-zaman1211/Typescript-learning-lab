type ChaiOrder = {
    type : string;
    sugar : number;
    strong : boolean;
}
// we can combine when the signature of more functions are same 
// as type

function makeChai(order : ChaiOrder){
    console.log(order);
}

function serveChai(order :ChaiOrder){
    console.log(order)
}

type teaRecipe ={
    water : number;
    milk : number;
}

class maslaChai implements teaRecipe{
    water = 100 ;
    milk = 50;
}

interface cupSize { 
    size :"small" | "medium"
}

class Chai implements cupSize{
    size: "small" | "medium" = "small"
}

interface Response {ok : true}

class respnseType implements Response{
    ok : true = true
}


///// oop practice exercises /////////

class Book {

    constructor(){
        console.log("hello")
    }

    getValues(name:string, author:string, price:number){
        console.log(`name:${name} , author:${author}, price:${price}`)
    }
}

const newBook = new Book()
newBook.getValues("Bees minite phely", "aroob", 3000)

class User {
    fullname : string
    email : string
    constructor (name:string, email:string){
        this.fullname = name;
        this.email = email 

        console.log(`name : ${this.fullname}, email : ${this.email}`)
    }
}

const user = new User("arooba zaman", "zamanarooba@gmail.com")
