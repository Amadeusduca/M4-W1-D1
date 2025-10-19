/*ESERCIZIO 1*/

function randomNumber(low, high) {
    return Math.floor(Math.random() * (high - low + 1)) + low
}

let number1 = randomNumber(0, 50)
console.log(number1)

let number2 = randomNumber(0, 50)
console.log(number2)

function is50(n1, n2) {
    if (n1 === 50 || n2 === 50 || n1 + n2 === 50) {
        console.log(true)
    } else {
        console.log(false)
    }
}

is50(number1, number2)

/*ESERCIZIO 2*/

const str = "ciao mondo!"
const position = 2

function removeChar(string, position) {
    const newString = str.slice(0, position) + string.slice(position + 1)
    console.log(newString)
}

removeChar(str, position)

/*ESERCIZIO 3*/

const number3 = 30
const number4 = 77

function numberContain(n3, n4){
    if(n3 && n4 < 70 && n3 && n4 > 40 || n3 && n4 < 100 && n3 && n4 > 70 ){
        console.log(true)
    } else {
        console.log(false)
    }
}
numberContain(number3, number4)

/*ESERCIZIO 4*/

const city = "los Angeles"
const city2 = "new orleans"
const city3 = "roma"

function isLos(nameCity){
    const str = "los"
    const str2 = "new"
    if(nameCity.includes(str)|| nameCity.includes(str2)){
        console.log(nameCity)
    } else {
        console.log(false)
    }
}

isLos(city3)

/*ESERCIZIO 5*/

const array1 = [1,2,3,4,5,6,7,8,9]

function arrayElemntsCount(array){
    const arraylen = array.length
    console.log(arraylen)
 }
arrayElemntsCount(array1)

function arrayElementSum(array){
    let sum = 0
    for(let i= 0; i < array.length; i++){
        sum += array[i]
    }
    console.log(sum)
}

arrayElementSum(array1)

/*ESERCIZIO 6*/ 
 const arr1 = [1,2,3,4,5]
 const arr2 = [8,7,6,4,5]

 function is1or3(array){
    if(array.includes(1) && array.includes(3)){
        console.log(false)
    } else {
        console.log(true)
    }
 }
 is1or3(arr2)

 /*ESERCIZIO 7*/
 
const corner = 180

 function typeCorner(x){
    if(x < 90){
        console.log("acuto")
    } else if (x >90 && x < 180){
        console.log("ottuso")
    } else if (x === 90){
        console.log("retto")
    } else if (x === 180 ){
        console.log("piatto")
    }
 }
 typeCorner(corner)

 /*ESERCIZIO 8*/

 const str3 = "buongiorno a tutti"

 function acronimoCreated(str){
    const words = str.split(" ")
    const initialWords = words.map(word => word[0])
    const acronimo = initialWords.join("")
    console.log(acronimo)
 }
 acronimoCreated(str3)


