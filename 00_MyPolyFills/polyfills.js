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

arr = [1, 656, 7, 9]

const mapped = arr.myMap(element =>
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

arr = [1, 6, 7, 9]

arr.myForEach(element => {
    console.log(element);
})



Array.prototype.myFilter = function () {

}




Array.prototype.flat = function () {

}

Array.prototype.myReduce = function () {

}