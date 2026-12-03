// Prototype Based Inheritence
// ===> JS uses prototype-based object model where objects inherit properties and behavior from other objects.
const prithviraj = {
    name: "Prithviraj",
    generation: "grandfather",
    cookTraditionalDish() {
        return `${this.name} cooks an ancient family recipe.`
    }
}
const raj = Object.create(prithviraj)
raj.name ="raj"
raj.generation ="father"
raj.runBusiness = function(){
    return `${this.name} runs a family Business`
}

console.log(raj.cookTraditionalDish());
const ranbir = Object.create(raj)

ranbir.name = "ranbir"
ranbir.generation ='Son'
ranbir.makeFilm = function(){
    return `${this.name} directs blockbuster movies`
}

console.log(ranbir.makeFilm());
console.log(ranbir.runBusiness());
console.log(ranbir.cookTraditionalDish());

// PolyFills

Array.prototype.last = function(){
    return this[this.length-1]
}
const arr =[1,6,7,9,6,25]

console.log(arr.last());

