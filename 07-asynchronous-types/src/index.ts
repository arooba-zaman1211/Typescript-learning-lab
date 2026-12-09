import axios from "axios"
import type { AxiosResponse } from "axios";

interface Todo{
    userId : number;
    id : number;
    title : string;
    completed : boolean
}

axios.get('https://jsonplaceholder.typicode.com/todos/1').then(response =>{
    console.log("hello")
})

const fetchData = async() =>{
    try{
        // variable type is axios response and we can pass the structure or what we expect as Todo
        const response: AxiosResponse<Todo> = await axios.get("https://jsonplaceholder.typicode.com/todos/1")
        console.log("Todao", response.data)
    }
    catch(error: any){
       if(axios.isAxiosError(error)){
        console.log("Axios error", error.message)
        if(error.response){
            console.log(error.response.status)
        }
       }
    }
}

fetchData()

const fetchdata2 = async () => {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");

        if (!res.ok) {
            throw new Error(`HTTP Error: ${res.status}`);
        }

        const data: Todo = await res.json();

        console.log("Fetch data:", data);
    }
    catch (error: unknown) {
        console.log("Fetch error:", error);
    }
};

fetchdata2(); 

// Call-back function

function processUser(
    name:string,
    callback:(message: string)=> void 
){
    console.log(`Welcome ${name}`)
}

processUser( "Arooba", (message)=>{
    console.log("called")
})

// Promises

function getUser():Promise<string>{
    return Promise.resolve("Ali")
}
console.log(getUser())

// Promise that resolves into object

type User ={
    id:string,
    name: number
}

function fetchUser(): Promise<User> {
    return Promise.resolve({
        id: "1",
        name: 263
    });
}

// await and async

async function getuser():Promise<User>{
    try{
        const result = await fetchUser()
        return result
    } catch(error:unknown){
        if(error instanceof Error){
            console.log(error)
        }
        throw error
    }
}

const results = await Promise.allSettled([
    getUser()
]);