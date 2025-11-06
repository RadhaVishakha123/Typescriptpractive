//narrowing , in , typeof, instanceof
//type assertion.
type fish={swim:()=>void};
type bird={fly:()=>void};
function isfish(pet:fish|bird){
    return (pet as fish).swim !== undefined;
}
//in ("propertyName" in object)
type User={name:string; email:string}
type admin={name:string;isadmin:boolean}
function checkuse(person:User|admin){
    if("isadmin" in person){
        console.log("Admin:",person.name);
    }
    else{
        console.log("user:",person.email)
    }
}
//typeof (typeof variable === "type")
function Userid(id:string|number){
    if(typeof id === "string"){
        console.log("id is string")

    }
    else{
        console.log("id is Number")

    }
}
Userid(1) // for number
Userid("A002") // for string
//instanceof (object instanceof ClassName)
class instra{
    public post:string
    public like:number
    constructor(post:string ,like:number){
        this.post=post;
        this.like=like;
    }
    displayInstralike():void{
    console.log("post like:",this.like);
   }  
}
class facebook{
    constructor(public post:string, public like:number){
        this.post=post;
        this.like=like;
    }
    displayfackbooklike():void{
    console.log("post like:",this.like);
   }  

}
function callfun(pro:instra|facebook){
    if(pro instanceof instra ){
       pro.displayInstralike(); 
    }
    else{
        pro.displayfackbooklike();
    }

}
let instraobj:instra=new instra("foodpost",400);
let facebookobj:facebook=new facebook("travalingphoto",200);
callfun(instraobj)
callfun(facebookobj)
//error handling, exhaustive type checking =>never
//This function (or expression) will never successfully finish or return.”
//exhaustive type checking example
interface one{
    name:"A"
}
interface two{
    name:"b"
}
type pract=one|two
function example(prop:pract){
    switch(prop.name){
        case "A":
            return ""
        case "b":
            return ""
        default:
            const _exhaustive: never=prop;
        return ""
    }
}