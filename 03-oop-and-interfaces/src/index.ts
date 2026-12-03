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