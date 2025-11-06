class user{
     email:string
     name:string
     count:number=1
     private readonly citi:string=""
     constructor(email:string,name:string){
        this.email=email;
        this.name=name
     }
     get countvalue():number{
        return this.count
     }
     set countvalue(count){//A 'set' accessor cannot have a return type not void 
if(count<=1){
    throw new Error("")
}
this.count=count
     }


}
let obj=new user("demo@.com","vish")
//obj.citi="jaipur" Cannot assign to 'citi' because it is a read-only property.
//obj.citi  //Property 'citi' is private and only accessible within class 'user'.