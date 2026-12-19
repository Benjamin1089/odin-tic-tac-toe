function makeGameboard () {
    let board = ['','','','','','','','',''];
    const updateBoard = function(position, value) {
        board[position] = value;
    }
    const visualizeBoard = function() {
        let tiles = Array.from(document.querySelectorAll(".gamegrid > div"));
        for (let i=0; i<9; i++) {
            tiles[i].textContent = board[i];
            if (board[i] != '') {
                tiles[i].classList.add('captured');
            } else {
                tiles[i].classList.remove('captured');
            }
            if (board[i] == 'X') {
                tiles[i].classList.add('x');
            } else {
                tiles[i].classList.remove('x');
            }
        }
    }
    const horizontalCheck = function(player) {
        if(this.board[0] == player && this.board[1] == player && this.board[2] == player) {
            return true;
        } else if(this.board[3] == player && this.board[4] == player && this.board[5] == player) {
            return true;
        } else if(this.board[6] == player && this.board[7] == player && this.board[8] == player) {
            return true;
        } else {
            return false;
        }
    }
    const verticalCheck = function(player) {
        if(this.board[0] == player && this.board[3] == player && this.board[6] == player) {
            return true;
        } else if(this.board[1] == player && this.board[4] == player && this.board[7] == player) {
            return true;
        } else if(this.board[2] == player && this.board[5] == player && this.board[8] == player) {
            return true;
        } else {
            return false;
        }
    }
    const diagonalCheck = function(player) {
        if(this.board[0] == player && this.board[4] == player && this.board[8] == player) {
            return true;
        } else if(this.board[2] == player && this.board[4] == player && this.board[6] == player) {
            return true;
        } else {
            return false;
        }
    }
    const checkFull = function() {
        if (this.board[0] != '' && this.board[1] != '' && this.board[2] != '' && this.board[3] != '' && this.board[4] != '' && this.board[5] != '' && this.board[6] != '' && this.board[7] != '' && this.board[8] != '') {
            return true;
        } else {
            return false;
        }
    }
    return { board, updateBoard, visualizeBoard, horizontalCheck, verticalCheck, diagonalCheck, checkFull };
}

function newPlayer (playerName, letter) {
    let name = playerName;
    let side = letter;
    let active = false;
    const toggleActive = function() {
        if(this.active == false) {
            this.active = true;
        } else {
            this.active = false;
        }
    }
    return { name, side, active, toggleActive };
}

function makeGame(p1Name, p2Name) {
    let gameboard = makeGameboard();
    gameboard.visualizeBoard();
    let player1 = newPlayer(p1Name, 'X');
    let player2 = newPlayer(p2Name, 'O');
    player1.toggleActive();
    const switchTurn = function() {
        this.player1.toggleActive();
        this.player2.toggleActive();
        if (this.player1.active == true) {
            document.querySelector("h1").textContent = `${this.player1.name}'s turn.`;
        } else {
            document.querySelector("h1").textContent = `${this.player2.name}'s turn.`;
        }
    }
    const findWinner = function() {
        if(this.gameboard.horizontalCheck('X') == true || this.gameboard.verticalCheck('X') == true || this.gameboard.diagonalCheck('X') == true) {
            return 'X';
        } else if(this.gameboard.horizontalCheck('O') == true || this.gameboard.verticalCheck('O') == true || this.gameboard.diagonalCheck('O') == true) {
            return 'O';
        } else if (this.gameboard.checkFull() == true) {
            return 'Tie';
        } else {
            return 'Continue';
        }
    }
    const takeTurn = function(position) {
        if (this.player1.active == true) {
            this.gameboard.updateBoard(position, 'X');
        } else if (this.player2.active == true) {
            this.gameboard.updateBoard(position, 'O');
        }
        this.gameboard.visualizeBoard();
        let winner = this.findWinner();
        if (winner == 'X') {
            this.player1.active = false;
            this.player2.active = false;
            document.querySelector("h1").textContent = (this.player1.name + ' wins!');
        } else if(winner == 'O') {
            this.player1.active = false;
            this.player2.active = false;
            document.querySelector("h1").textContent = (this.player2.name + ' wins!');
        } else if (winner == 'Tie') {
            this.player1.active = false;
            this.player2.active = false;
            document.querySelector("h1").textContent = ("It's a tie!");
        } else {
            this.switchTurn();
        }
    }
    return { gameboard, player1, player2, switchTurn, findWinner, takeTurn };
}

function makeTileButtons() {
    let tiles = Array.from(document.querySelectorAll('.gamegrid > div'));
    for (let i=0; i<tiles.length; i++) {
        tiles[i].addEventListener("click", function() {
            if  (tiles[i].classList.contains('captured') == false) {
                game.takeTurn(i);
            } else {
                document.querySelector("h1").textContent = `You cannot take another player's tile!`;
            }
                
        });
    }
}

function makeGameStartButton() {
    const startButton = document.querySelector('.start');
    startButton.addEventListener("click", function() {
        event.preventDefault();
        let input1 = document.querySelector("#p1Input");
        let input2 = document.querySelector("#p2Input");
        let p1 = input1.value;
        input1.value = '';
        let p2 = input2.value;
        input2.value = '';
        game = makeGame(p1, p2);
        document.querySelector("h1").textContent = `Game Started! ${p1}'s turn.`
    });
}

let game;
makeGameStartButton();
makeTileButtons();