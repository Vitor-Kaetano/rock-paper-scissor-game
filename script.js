//função getComputerChoice retorna string aleatória
//função gethumanChoice retorna escolha do jogador
//humanScore armazena pontuação
//computerScore armazena pontuação
//função playRound recebe humanChoice e computerchoice
//playRound deve escrever no console a mensagem “You lose! Paper beats Rock”. ou o oposto
//função playGame que chama playRound 5 vezes, armazena score e declara um vencedor no final

function getHumanChoice(){
    return prompt("Escolha: Pedra, Papel ou Tesoura.");
}

function getComputerChoice(){
    
    choice = Math.floor(Math.random()*3);
    switch (choice) {
    case 0:
    return "pedra"
    case 1:
        return "papel"
    case 2:
        return "tesoura"
    }
 }





function playGame(){
    let humanScore = 0;let computerScore = 0;

    function playRound(humanChoice, computerChoice){  
        humanChoice = humanChoice.toLowerCase();      
        
        if (humanChoice === "pedra" && computerChoice === "papel"){
            computerScore++
            console.log(`Você perdeu! ${humanChoice} perde para ${computerChoice}\nPlacar\n Humano: ${humanScore}\n Computador: ${computerScore}!`);           
        };
        if (humanChoice === "pedra" && computerChoice === "tesoura"){
            humanScore++; 
            console.log(`Você venceu! ${humanChoice} vence ${computerChoice}\nPlacar\n Humano: ${humanScore}\n Computador: ${computerScore}!`);
        };
        if (humanChoice === "pedra" && computerChoice === "pedra"){
            console.log(`Empate! ${humanChoice} empata com ${computerChoice}\nPlacar\n Humano: ${humanScore}\n Computador: ${computerScore}!`);
        };
        if (humanChoice === "papel" && computerChoice === "tesoura"){
            computerScore++
            console.log(`Você perdeu! ${humanChoice} empata com ${computerChoice}\nPlacar\n Humano: ${humanScore}\n Computador: ${computerScore}!`);
        };
        if (humanChoice === "papel" && computerChoice === "papel"){
            console.log(`Empate! ${humanChoice} empata com ${computerChoice}\nPlacar\n Humano: ${humanScore}\n Computador: ${computerScore}!`);
        };
        if (humanChoice === "tesoura" && computerChoice === "tesoura"){
            console.log(`Empate! ${humanChoice} empata com ${computerChoice}\nPlacar\n Humano: ${humanScore}\n Computador: ${computerScore}!`);
        };
        if (humanChoice === "papel" && computerChoice === "pedra") {
            humanScore++;
            console.log(`Você venceu! ${humanChoice} vence ${computerChoice}\nPlacar\n Humano: ${humanScore}\n Computador: ${computerScore}!`);
        };
        if (humanChoice === "tesoura" && computerChoice === "pedra") {
            computerScore++;
            console.log(`Você perdeu! ${humanChoice} perde para ${computerChoice}\nPlacar\n Humano: ${humanScore}\n Computador: ${computerScore}!`);
        };
        if (humanChoice === "tesoura" && computerChoice === "papel") {
            humanScore++;
            console.log(`Você venceu! ${humanChoice} vence ${computerChoice}\nPlacar\n Humano: ${humanScore}\n Computador: ${computerScore}!`);
        };
    }

    

    for (let i=0;i<5;i++){
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();

        playRound(humanChoice, computerChoice);
    }
}

playGame();
