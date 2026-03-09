const userword = prompt("inserisci una parola")


function ispal(userword) {
    let reversedword = ""
    for (let i = userword.length - 1; i >= 0; i--) {
        reversedword = reversedword + userword[i]
        if (reversedword === userword) {
            console.log("è palindromo")
        }
    }
}

ispal(userword)

const choose = prompt("Scegli pari o dispari")
const usernumb = number[prompt("scegli un numero da 1 a 5")]
const min = 1
const max = 5
function randomnumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
const compnumber = randomnumber(1,5)
let iseven = false
let isodd = false
let resultnumber = compnumber + usernumb
function oddoreven() {
    
    if (resultnumber % 2 === 0) {
        iseven = true
    }
    else if (resultnumber % 2 !== 0) {
        isodd = true
    }
}

function whowin() {
    if (choose === "pari" && iseven === true) {
        console.log("hai vinto") }
        else if (choose === "dispari" && isodd=== true) {
            console.log("hai vinto")}
            else console.log("hai perso")
        }
    

oddoreven ()
whowin ()