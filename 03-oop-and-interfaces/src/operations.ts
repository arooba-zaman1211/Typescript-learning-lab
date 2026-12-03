
// this or this nothing else but one of these 
// literal types
type TeaType = "masala" | "ginger" | "lemon"

/// union 
function orderChai(t : TeaType){
    console.log(t);
}

/// intersection

type basechai = {tealeaves : number}
type extra = {masala : number }

type Chai = basechai & extra
// here both were necessary
const cup: Chai = {
    masala : 1,
    tealeaves: 4
}

//optional 
type user ={
    username : string,
    bio?: string
}

const u1: user = {username: "siudfhwe"}
const u2: user = {username : "sidhfs", bio: "sodhfsy"}

// readonly can be set once 
type config ={
    readonly appName : string
    version : number 
}

const cfg: config ={
    appName : "asojdua",
    version : 8
}