// generic function
interface databse{
    name:string,
    age:number
}
function  anotherfunction<t,u extends number,w extends databse>(valueone:t,valuetwo:u,data:w):object{
    return {
        valueone,valuetwo
    }
}
anotherfunction("age",4,{name:"xsss",age:1})
anotherfunction(5,4,{name:"xsss",age:1})
interface quiz{
    name:string,
    type:string
}
interface course{
    name:string,
    authre:string,
    subject:string
}
//generic class
class sellable<t>{
    public cart:t[]=[]
    addtocart(products:t){
        this.cart.push(products)
    }
}
// let obj =new sellable<string>();
// obj.addtocart("apply")
let obj1 =new sellable<number>();
obj1.addtocart(12)
//gereric interface
interface Pair<T, U> {
  first: T;
  second: U;
}

const pair1: Pair<string, number> = { first: "Age", second: 25 };
const pair2: Pair<boolean, string> = { first: true, second: "Active" };
console.log("pair:",pair1);
console.log("pair:",pair2);