Array.prototype.flat = function(){

}
Array.prototype.myMap = function(){

}
Array.prototype.myReduce = function(){

}
Array.prototype.myForEach = function(callback){
    for(let i =0;i<this.length;i++){
        callback(this[i],i,this)
    }
}

arr=[1,6,7,9]

arr.myForEach(element =>{
    console.log(element);  
})


Array.prototype.myFilter = function(){

}







