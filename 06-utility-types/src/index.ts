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
