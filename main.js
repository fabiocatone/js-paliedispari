const userword = prompt("inserisci una parola")
let reversedword = ""

function ispal (userword){
    for (let i = userword.length - 1 ; i>=0; i--) {
         reversedword=reversedword+userword[i]
        if (reversedword===userword) {
            console.log("è palindromo")
        }
    }
}

ispal(userword)