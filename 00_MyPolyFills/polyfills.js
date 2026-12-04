Array.prototype.myMap = function (callback) {
    if (typeof (callback) !== 'function') {
        throw new TypeError(callback + " is not a function")
    }
    const newArr = []
    for (let i = 0; i < this.length; i++) {
        newArr.push(callback(this[i], i, this))
    }
    return newArr
}

const arr1 = [1, 656, 7, 9]

const mapped = arr1.myMap(element =>
    element = element * 2
)

console.log(mapped);


Array.prototype.myForEach = function (callback) {
    if (typeof (callback) !== 'function') {
        throw new TypeError(callback + " is not a function")
    }
    for (let i = 0; i < this.length; i++) {
        callback(this[i], i, this)
    }
}

const arr2 = [1, 6, 7, 9]

arr2.myForEach(element => {
    console.log(element);
})



Array.prototype.myFilter = function () {

}




Array.prototype.flat = function () {

}

Array.prototype.myReduce = function (callback, intialValue) {
    if (typeof (callback) !== 'function') {
        throw new TypeError(callback + " is not a function")
    }

    let acc = intialValue
    let index = 0
    if (acc === undefined) {
        if (arr.length === 0) {
            throw new TypeError('Reduce of empty array with no initial value');
        }
        acc = this[0]
        index = 1
    }

    for (let i = index; i < this.length; i++) {
        acc = callback(acc, this[i], i, this)
    }
    return acc
}

const arr = [1, 8, 9, 7, 6]
const sum = arr.myReduce((acc, currentval) => acc + currentval, 0)

console.log("reduce", sum);
