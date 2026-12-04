// generics are templates, makes code resuable
function wrapInArray<T>(item:T):T[]{
    return [item]
}// if i pass array of integer get array of integer and same for string etc

console.log(wrapInArray("masla"))
console.log(wrapInArray(42))
console.log(wrapInArray({flavor : "Ginger"}))

function pair<A,B>(a : A, b : B): [A,B]{
    return [a , b]
}

console.log(pair("masla", "test"))
console.log(pair(23, 54))

// we can make generic interface
interface Box<T> {
    content : T
}

const numberBoxString : Box<string> = { content : "2364"}
const numberBox : Box<number> = {content : 364}

// we use it mostly in api responses 

interface ApiPromise<T> {
    status : number,
    data : T
}

const res: ApiPromise<{flavor : string}> ={
    status: 200,
    data: {flavor : "masla"}
}