class Chai {
    flavour: string 
   // price : number 

    constructor(flavour: string ){
        this.flavour = flavour
        console.log(this)
    }
}

const masalChai = new Chai("Ginger")
masalChai.flavour = "masala"

// excess modifier 
class Chai2 {
    public flavor : string = "Masala"
    private secretIngredients = "Cardamom"

    reveal(){
        return this.secretIngredients  
    }

}

class Shop{
    protected shopName = "Chai corner"
}

class Branch extends Shop{
    getName(){
        return this.shopName
    }
}

class Walet{
    #balance = 100 // this is also private 

    getBalance(){
        return this.#balance
    }

}

class Cup {
    readonly capacity : number = 250

    constructor(capacity : number ){
        this.capacity = capacity
    }
}

class ModernChai {
    private _sugar = 2

    get sugar(){
        return this.sugar
    }
    set sugar(value:number){
        if (value > 5  ) throw new Error("Too Sweet");
        this._sugar +=1
    }
}

class EkChai {
    static shopName = "chaicode caffee"

    constructor(public flavour: string){

    }
}

// u wanna make class but u dont want to make object with it 

abstract class Drink {
    abstract make(): void 
}

class MyChai extends Drink {
    make (){
        console.log("sdferf")
    }
}
// here we used Heater as a type of variable and can use 
// values inside Heater inside of class using it 
class Heater {
    heat(){

    }
}

class ChaiMaker {
    constructor(private heater : Heater){

    }
    make(){
        this.heater.heat
    }
}

const c = new Chai2()

