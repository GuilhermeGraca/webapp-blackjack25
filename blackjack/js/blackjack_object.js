// Blackjack object

class Carta {
    constructor(valor, naipe) {
        this.valor = valor; 
        this.naipe = naipe; 
    }

    getValor() {
        if (['jack', 'queen', 'king'].includes(this.valor)) {
            return 10; 
        } else if (this.valor === 'ace') {
            return 11; 
        } else {
            return parseInt(this.valor); 
        }
    }

    toString() {
        return `${this.valor} of ${this.naipe}`;
    }
}
/**
 * Class that represents the Blackjack game.
 */
class Blackjack {
    // Constant that defines the maximum points to avoid busting in Blackjack
    static MAX_POINTS = 25;
    // Constant that defines the point threshold at which the dealer must stand
    static DEALER_MAX_TURN_POINTS = 21;

    /**
     * Creates an instance of Blackjack and initializes the deck.
     */
    constructor() {
        this.dealerCards = []; // Array to hold the dealer's cards
        this.playerCards = []; // Array to hold the player's cards
        this.dealerTurn = false; // Flag to indicate if it's the dealer's turn to play

        // State of the game with information about the outcome
        this.state = {
            gameEnded: false, // Indicates whether the game has ended
            playerWon: false, // Indicates if the player has won
            dealerWon: false, // Indicates if the dealer has won
            playerBusted: false, // Indicates if the player has exceeded MAX_POINTS
            dealerBusted: false // Indicates if the dealer has exceeded MAX_POINTS
        };

        // Initialize the deck of cards
        this.deck = this.shuffle(this.newDeck()); // Create and shuffle a new deck
    }

    //TODO: Implement this method
    /**
     * Creates a new deck of cards.
     * @returns {Card[]} - An array of cards.
     */
    newDeck() {
        const valores = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'jack', 'queen', 'king', 'ace'];
        const naipes = ['hearts', 'spades', 'diamonds', 'clubs'];
        const deck = [];

        for (let i = 0; i < naipes.length; i++) {
            for (let j = 0; j < valores.length; j++) {
                deck.push(new Carta(valores[j], naipes[i]));
            }
        }
    
        return deck;
    }

    //TODO: Implement this method
    /**
     * Shuffles the deck of cards.
     * @param {Card[]} deck - The deck of cards to be shuffled.
     * @returns {Card[]} - The shuffled deck.
     */
    shuffle(deck) {
        //Algoritmo Fisher Yates
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1)) //numero entre 0 e i
            const temp = deck[i]
            deck[i] = deck[j]
            deck[j] = temp //troca as cartas
        }
        return deck;
    }

    /**
     * Returns the dealer's cards.
     * @returns {Card[]} - An array containing the dealer's cards.
     */
    getDealerCards() {
        return this.dealerCards.slice(); // Return a copy of the dealer's cards
    }

    /**
     * Returns the player's cards.
     * @returns {Card[]} - An array containing the player's cards.
     */
    getPlayerCards() {
        return this.playerCards.slice(); // Return a copy of the player's cards
    }

    /**
     * Sets whether it is the dealer's turn to play.
     * @param {boolean} val - Value indicating if it's the dealer's turn.
     */
    setDealerTurn(val) {
        this.dealerTurn = val; // Update the dealer's turn status
    }

    //TODO: Implement this method
    /**
     * Calculates the total value of the provided cards.
     * @param {Card[]} cards - Array of cards to be evaluated.
     * @returns {valorCartas} - The total value of the cards.
     */
    getCardsValue(cards) {
        let valorCartas = 0;
        let numAs = 0;
    
        //soma o valor das cartas e conta quantos Ases há
        for (let i = 0; i < cards.length; i++) {
            let valor = cards[i].getValor();
            valorCartas += valor;
    
            if (cards[i].valor === 'ace') {
                numAs++;
            }
        }
    
        //se o valor passar de 25 e houver ás
        while (valorCartas > Blackjack.MAX_POINTS && numAs > 0) {
            valorCartas -= 10; // - 10 para o Ás passar a ser 1
            numAs--; //diminui o número de Ases restantes
        }
    
        return valorCartas;
    }
    
    //TODO: Implement this method
    /**
     * Checks the game state based on the dealer's and player's cards.
     * @returns {Object} - The updated game state.
     */
    getGameState() {
        const playerValue = this.getCardsValue(this.playerCards)
        const dealerValue = this.getCardsValue(this.dealerCards)
        
        //verifica se o jogador rebentou
        if (playerValue > Blackjack.MAX_POINTS) {
            this.state.gameEnded = true;
            this.state.playerBusted = true; 
            this.state.dealerWon = true; 
        } 
        //verifica se o dealer rebentou
        else if (dealerValue > Blackjack.MAX_POINTS) {
            this.state.gameEnded = true;
            this.state.dealerBusted = true; 
            this.state.playerWon = true; 
        } 
        //verifica se o jogador ou o dealer atingiu o limite de pontos
        else if (playerValue === Blackjack.MAX_POINTS) {
            this.state.gameEnded = true;
            this.state.playerWon = true; 
        } 
        //verifica se, no caso do dealer atingir entre 21 pontos inclusivé e 25 pontos inclusivé e se estes pontos forem maior que os pontos do jogador, ele ganha
        else if (dealerValue >= Blackjack.DEALER_MAX_TURN_POINTS && dealerValue <= Blackjack.MAX_POINTS){
            if(dealerValue > playerValue){
                this.state.gameEnded = true;
                this.state.dealerWon = true;
            }
        }
        
        return this.state; //retorna o estado atualizado do jogo
    }

    //TODO: Implement this method
    /**
     * Executes the dealer's move by adding a card to the dealer's array.
     * @returns {Object} - The game state after the dealer's move.
     */
    dealerMove() {
        if (this.deck.length === 0) {
            console.log("O baralho está vazio. Não é possível adicionar mais cartas.")
            return this.state; //retorna o estado atual se não houver mais cartas
        }
    
        // Pega a próxima carta do baralho 
        const proximaCarta = this.deck.pop() //remove a última carta do baralho (.pop() remove o ultimo elemento e retorna o)
        this.dealerCards.push(proximaCarta) //adiciona a carta ao array do dealer (.push() adiciona elementos ao array)
        updatePoints(game)
        //atualiza o estado do jogo
        return this.getGameState();
    }

    //TODO: Implement this method
    /**
     * Executes the player's move by adding a card to the player's array.
     * @returns {Object} - The game state after the player's move.
     */
    playerMove() {
        if (this.deck.length === 0) {
            console.log("O baralho está vazio. Não é possível adicionar mais cartas.")
            return this.state; 
        }
 
        const proximaCarta = this.deck.pop()
        this.playerCards.push(proximaCarta)
        updatePoints(game)

        return this.getGameState();
    }
}
