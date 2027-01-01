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
console.log(somethingFromLastClass());  // Output will be function as this sotres only the reference above.


const debutant2 = new Debutant("Vaibhav")
console.log(debutant1.walkOut === debutant2.walkOut)