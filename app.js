var result = document.getElementById("input")
// var a = "test"
// a.slice()
function num(n){
    result.value +=n
}
function Equal(){
    var res = eval(result.value)
    result.value=res
}
function clearFun(){
    result.value=""
}
function backSpace(){
    console.log(result.value.length)
    result.value=result.value.slice(0,result.value.length-1)
}
function Square(){
    result.value=result.value*result.value
}
function CubeData(){
    result.value=result.value*result.value*result.value
}
function Sqrtfunc(){
    result.value=Math.sqrt(result.value)
}
function Cbrtfunc(){
    result.value=Math.cbrt(result.value)
}
function Pi(){
    result.value+="3.14"
}