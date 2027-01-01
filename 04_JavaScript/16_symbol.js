const aadhar_of_aman = Symbol("aadhar")
const aadhar_of_kushal = Symbol("aadhar")

console.log(typeof aadhar_of_aman);

console.log(aadhar_of_aman === aadhar_of_kushal);
console.log(aadhar_of_aman.toString());
console.log(aadhar_of_aman.description);


const nonIndian = Symbol()
console.log(nonIndian.description);  // Undefined


const biometricHash = Symbol("biometricHash")
const bloodGroup = Symbol("bloodGroup")
const citizenRecord = {
    name:"Ved Pandey",
    age:21,
    [biometricHash]:"a7wyvjht873",
    [bloodGroup]:"B+"
}
console.log(Object.keys(citizenRecord));

console.log(Object.getOwnPropertySymbols(citizenRecord));


const rtiQuerybook = {
    queries:["Infra budget","Ration Card","Educatiob budget","Startup Laws"],
    [Symbol.iterator](){
        let index = 0
        const queries = this.queries
        return {
            next(){
                if(index<queries.length){
                    return {value:queries[index++],done:false}
                }
                return {value:undefined,done:true}
            }
        }
    }
}

for(const query of rtiQuerybook){
    console.log(`Filling RTI : ${query}`);
    
}

 const governmentScheme ={
    name:"PM Kisan Yojana",
    people:45,
    [Symbol.toPrimitive](hint){
        if(hint === "string")return this.name
        if(hint === "number")return 100
    }
 }
console.log(+governmentScheme);
console.log(`${governmentScheme}`);
