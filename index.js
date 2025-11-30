let cards = []
let sum = 0
let hasBlackjack = false
let isAlive = false
message = ""

let player = {
    name: "Rajat",
    chips: 145
}
let playerel = document.getElementById("player-el")
playerel.innerText = player.name + ": $" + player.chips

let sum_el = document.getElementById("sum")
//another way to do that is query selector
// let sum_el = document.querySelector("#sum")
// in this we use querySelector and when we use query selector we have to be specific about the  id so we pass the parameter with an --- hasthtag # for id and  dot . for class

let cardel = document.querySelector("#cards")

function getRandomCard(){
    let num = Math.floor(Math.random()*13)+1

    if (num===1){
        num = 11
        return num
    }

    else if(num>10){
        num = 10
        return num
    }

    else{
        return num 
    }
}

function render(){
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards =  [firstCard, secondCard]
    sum = firstCard + secondCard
    isAlive=true

    start()
}

function start(){
    cardel.textContent = "Sum:"
    
    for(let i=0; i<cards.length;i++){
        cardel.textContent += cards[i] + " "

    }

    
    if (sum>21){
    message = "You're out of the game! 😭"
    isAlive = false
    }

    else if(sum === 21){
        message = "Wohoo! You've got Blackjack! 🥳"
        hasBlackjack = true
    }

    else{
        message = "Do you want to draw a new card? 🙂"

    }

    document.getElementById("message-el").textContent = message

    sum_el.textContent = "Sum:" + sum

   



}

function newCard(){
    console.log("Drawing out new card from the deck!")
    if (isAlive===true && hasBlackjack===false){
        let newCard = getRandomCard()
        sum+=newCard
        cards.push(newCard)
        console.log(newCard)
        start()
    }


}
 


