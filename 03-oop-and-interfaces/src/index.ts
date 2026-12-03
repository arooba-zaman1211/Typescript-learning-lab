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

///// First exercise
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

///// Second exercise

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

///// Third exercise

class BankAccount {

    private balance:number = 0 
    
    constractor (){
        
    }

    add(num: number){
        this.balance += num
    }

    withdraw(num: number){
        if(num <= this.balance){
            this.balance -= num
            console.log(` Your remaining balance : ${this.balance}`)
        }
        else if(num > this.balance) {
            console.log(" Insufficient balance")
        }
    }
    
    getBalance(){
        if(this.balance>0){
            console.log(` Your balance is : ${this.balance}`)
        }
        else{
            console.log(` You'r balance is 0`)
        }
    }

}

const balance = new BankAccount()
balance.add(5);
balance.withdraw(9);

