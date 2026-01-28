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
       return "Pedra"
    case 1:
        return "papel"
    case 2:
        return "Tesoura"
    }
}





