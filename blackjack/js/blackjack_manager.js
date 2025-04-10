// Blackjack OOP

let game = null; // Stores the current instance of the game

/**
 * Function to debug and display the state of the game object.
 * @param {Object} obj - The object to be debugged.
 */
function debug(obj) {
    document.getElementById('debug').innerHTML = JSON.stringify(obj); // Displays the state of the object as JSON
}

/**
 * Initializes the game buttons.
 */
function buttonsInitialization() {
    document.getElementById('card').disabled = false; // Enables the button to draw a card
    document.getElementById('stand').disabled = false; // Enables the button to stand
    document.getElementById('new_game').disabled = true; // Disables the button for a new game
}

/**
 * Finalizes the buttons after the game ends.
 */
function finalizeButtons() {
    //TODO: Reveal the dealer's hidden card if you hid it like you were supposed to.

    document.getElementById('card').disabled = true; // Disables the button to draw a card
    document.getElementById('stand').disabled = true; // Disables the button to stand
    document.getElementById('new_game').disabled = false; // Enables the button for a new game
}

//TODO: Implement this method.
/**
 * Clears the page to start a new game.
 */
function clearPage() {
    //atualiza os elementos para vazio
    document.getElementById('dealer').innerHTML = '';
    document.getElementById('player').innerHTML = '';
    document.getElementById('game_status').innerHTML = '';
    document.getElementById('debug').innerHTML = '';

    //inicializa os botões
    buttonsInitialization();
}

//TODO: Complete this method.
/**
 * Starts a new game of Blackjack.
 */
function newGame() {
    clearPage() //limpa a página antes de iniciar um novo jogo
    game = new Blackjack() //cria uma nova instância do jogo

    const dealerElement = document.getElementById('dealer')
    const playerElement = document.getElementById('player')

    //dealer recebe duas cartas
    game.dealerMove(); // Primeira carta
    //A segunda carta é mostrada virada para baixo no doc html mas o dealer não a recebe realmente para não afetar os pontos mostrados
    const dealerCards = game.getDealerCards()

    //mostra as cartas do dealer no html
    printCard(dealerElement, dealerCards[0], false)
    dealerElement.innerHTML += '<img src="img/png/card_back_red.png" alt="X" class="card">'; // Carta virada para baixo

    //jogador recebe duas carta
    game.playerMove();
    game.playerMove();
    const playerCards = game.getPlayerCards()

    printCard(playerElement,playerCards[0],false) //não importa se o parametro replace está true ou false pq se criamos um novo jogo, a zona de cartas está vazia
    printCard(playerElement,playerCards[1],false) 

    buttonsInitialization()
    updatePoints(game)
    debug(game)
}


/**
 * Calculates and displays the final score of the game.
 * @param {Object} state - The current state of the game.
 */
function finalScore(state) {
    let mensagem = '';

    //guarda as pontuações atuais do dealer e do jogador
    const dealerPoints = game.getCardsValue(game.getDealerCards())
    const playerPoints = game.getCardsValue(game.getPlayerCards())

    //jogador rebentou
    if (state.playerBusted) {
        mensagem = 'O jogador rebentou! O dealer venceu!';
    }
    //dealer rebentou
    else if (state.dealerBusted) {
        mensagem = 'O dealer rebentou! O jogador venceu!';
    }
    //pontuações iguais (empate)
    else if (dealerPoints === playerPoints) {
        mensagem = 'Empate! Ninguém venceu.';
    }
    //dealer tem mais pontos que o jogador (sem rebentar)
    else if (dealerPoints > playerPoints && dealerPoints <= Blackjack.MAX_POINTS) {
        mensagem = 'O dealer venceu com uma pontuação maior!';
    }
    //jogador venceu (com mais pontos que o dealer)
    else if (playerPoints > dealerPoints) {
        mensagem = 'Parabéns! O jogador venceu com uma pontuação maior!';
    }

    
    // exibe a msg e finaliza os botões
    document.getElementById('game_status').innerText = mensagem;
    finalizeButtons()

    debug(game)
}



//TODO: Implement this method.
/**
 * Updates the dealer's state in the game.
 * @param {Object} state - The current state of the game.
 */
function updateDealer(state) {
    const dealerCards = game.getDealerCards()
    const dealerElement = document.getElementById('dealer')

    //imprime as cartas na mão do dealer
    for (let i = 0; i < dealerCards.length; i++) {
        printCard(dealerElement, dealerCards[i], i === 0)
        /*quando começa a imprimir as cartas (i === 0) tem q substituir o conteudo para desaparecer a carta que está virada para baixo
         e tambem para não imprimir as mesmas cartas varias vezes*/
    }
    
 
    if (state.gameEnded) {
        finalScore(state); //se o jogo tiver acabado exibe a mensagem
    }

    updatePoints(game)
    debug(game)
}

//TODO: Implement this method.
/**
 * Updates the player's state in the game.
 * @param {Object} state - The current state of the game.
 */
function updatePlayer(state) {
    const playerCards = game.getPlayerCards()
    const playerElement = document.getElementById('player')

    for (let i = 0; i < playerCards.length; i++) {
        printCard(playerElement, playerCards[i], i === 0)
        /*quando começa a imprimir as cartas (i === 0) tem q substituir o conteudo para não imprimir as mesmas cartas varias vezes*/
    }

    if (state.gameEnded) {
        finalScore(state);
    }

    updatePoints(game)
    debug(game)
}


//TODO: Implement this method.
/**
 * Causes the dealer to draw a new card.
 * @returns {Object} - The game state after the dealer's move.
 */
function dealerNewCard() {

    const gameState = game.dealerMove() //faz a jogada do dealer 

    //atualiza o dealer na interface
    updateDealer(gameState)
    
    debug(game)
    return gameState; //retorna o estado do jogo

}

//TODO: Implement this method.
/**
 * Causes the player to draw a new card.
 * @returns {Object} - The game state after the player's move.
 */
function playerNewCard() {
    //realiza a jogada do jogador, atualiza o jogador e retorna o estado do jogo. 

    const gameState = game.playerMove()
    
    updatePlayer(gameState)
    
    debug(game)
    return gameState;
}

//TODO: Implement this method.
/**
 * Finishes the dealer's turn.
 */  
function dealerFinish() {
    let gameState = game.getGameState()
    game.setDealerTurn(true)

    const delay = 1000; //delay de 1 segundo (1000 ms)

    function tirarCartas() {
        const dealerPoints = game.getCardsValue(game.getDealerCards())
    
        //tira cartas até atingir pelo menos 21 pontos ou enquanto não arrebentar
        if (!gameState.gameEnded && dealerPoints < Blackjack.DEALER_MAX_TURN_POINTS) {
            gameState = dealerNewCard();
            updateDealer(gameState);
            setTimeout(tirarCartas, delay); //chama a função novamente após o delay
        } else {
            gameState = game.getGameState();
            finalScore(gameState); 
            finalizeButtons(); 
        }
    }

    tirarCartas() //chama a função criada acima q define a sequencia de tirar cartas
    debug(game)
    return gameState; // Retorna o estado final do jogo
}

//TODO: Implement this method.
/**
 * Prints the card in the graphical interface.
 * @param {HTMLElement} element - The element where the card will be displayed.
 * @param {Card} card - The card to be displayed.
 * @param {boolean} [replace=false] - Indicates whether to replace the existing image.
 */
function printCard(element, card, replace = false) {
    const nomeImg = `${card.valor}_of_${card.naipe}.png`;
    const caminhoImg = `img/png/${nomeImg}`;

    const imgElement = document.createElement('img')
    imgElement.src = caminhoImg
    imgElement.alt = `${card.valor} of ${card.naipe}`; //texto alternativo para a imagem
    imgElement.className = 'card';

    //se o replace for verdadeiro, limpa o o q está no elemento antes de adicionar a nova carta
    if (replace) {
        element.innerHTML = '';
    }

    element.appendChild(imgElement)
}

function updatePoints(game) {
    const dealerPoints = game.getCardsValue(game.getDealerCards());
    const playerPoints = game.getCardsValue(game.getPlayerCards());

    // Atualiza o valor dos pontos no HTML
    document.getElementById('dealer-points').textContent = dealerPoints;
    document.getElementById('player-points').textContent = playerPoints;
}
