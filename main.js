const userword = prompt("inserisci una parola")


function ispal (userword){
    let reversedword = ""
    for (let i = userword.length - 1 ; i>=0; i--) {
         reversedword=reversedword+userword[i]
        if (reversedword===userword) {
            console.log("è palindromo")
        }
    }
}

ispal(userword)