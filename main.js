const userword = prompt("inserisci una parola")


function ispal(userword) {
    let reversedword = ""
    for (let i = userword.length - 1; i >= 0; i--) {
        reversedword = reversedword + userword[i]
    }
    if (reversedword === userword) {
        console.log("è palindromo")
    }
}

ispal(userword)

const choose = prompt("Scegli pari o dispari")
const usernumb = prompt("scegli un numero da 1 a 5")

function randomnumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
const compnumber = randomnumber(1,5)
console.log(compnumber)

let somma = compnumber + usernumb

function isEven(resultnumber) {
    
    if (resultnumber % 2 === 0) {
        return true
    } else if (resultnumber % 2 !== 0) {
        return false
    }
}

const iseven = isEven(somma)
console.log(iseven);

if (choose==="pari" && iseven === true) {
    console.log("Hai vinto")
} else if (choose === "dispari" && iseven === false) {
    console.log("Hai vinto")
}  else {
    console.log("Hai perso")
}

// function whowin() {
//     if (choose === "pari" && iseven === true) {
//         console.log("hai vinto") }
//         else if (choose === "dispari" && isodd=== true) {
//             console.log("hai vinto")}
//             else console.log("hai perso")
//         }
    


// whowin ()