class Cricketer {
    constructor(name, role) {
        this.name = name
        this.role = role
        this.matchesPlayed = 0
        this.stamina = 100
    }
    introduce() {
        return `${this.name} the ${this.role} | matchesPlayed:${this.matchesPlayed} | stamina:${this.stamina}`
    }
}

const player1 = new Cricketer("Virat", "Batsman")
const player2 = new Cricketer("Bumrah", "Bowler")

console.log(player1.hasOwnProperty("name"));
console.log(typeof Cricketer);  // Function -  Behind the scene the classes are the functions in the JS. Classes are syntectic sugar.

class Debutant {
    constructor(name) {
        this.name = name
        this.walkOut = () => `${this.name} walks out to bat for the first time.`
    }
    // walkOut(){
    //     return `${this.name} walks out to bat for the first time.`
    // }
}

const debutant1 = new Debutant("Shubhman")
const somethingFromLastClass = debutant1.walkOut
console.log(somethingFromLastClass());  // Output will be function as this stores only the reference above.
//  Arrow functions donot have their own this. They capture this from their surrounding scope.
// Inside the constructor, this refers to debutant1.

// So the arrow function remembers that this.

// Even when you detach the function:

const debutant2 = new Debutant("Vaibhav")
console.log(debutant1.walkOut === debutant2.walkOut)  // False --- Different References