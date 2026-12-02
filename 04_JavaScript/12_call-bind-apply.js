// call and apply ==> basic chef (kitchen)
// bind ==> return a new function



function cookDish(ingredient,style){
    return `${this.name} prepares ${ingredient} in ${style} style !`
}
console.log(cookDish());


const sharmaKitchen ={name:"Sharma jis Kitchen"}
const guptaKitchen ={name:"Gupta jis Kitchen"}


console.log(cookDish.call(guptaKitchen,"Paneer and Spices","Muglai"));


const guptaOrder = ["Chole kulche","Punjabi Dhaba"]

console.log(cookDish.apply(guptaKitchen,guptaOrder));


const maxArr = [90,65,4,5,88,56]

console.log(Math.max.apply(null,maxArr));  // null as a 'thisArg' - 'The value of this' inside the function

// other way 
console.log(Math.max(...maxArr));



// apply and call returns the results but bind returns a function.

function reportDelivery(location,status){
    return `${this.name} at ${location} :${status}`
}

const deliveryBoy = {name:"Ranveer"}

console.log("Call :",reportDelivery.call(deliveryBoy,"Mumbai","Ordered "));
console.log("Apply :",reportDelivery.apply(deliveryBoy,["Mars","Pick-Up"]))
console.log("Bind :",reportDelivery.bind(deliveryBoy,"Haridwar","Drop")

)
const bindReport = reportDelivery.bind(deliveryBoy,"Haridwar","Drop")

console.log(bindReport())


// Call and apply invokes the functions immediately
