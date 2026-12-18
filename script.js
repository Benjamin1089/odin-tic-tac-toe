function makeGameboard () {
    let board = ['','','','','','','','',''];
    const updateBoard = function(position, value) {
        board[position] = value;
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
    return { board, updateBoard, horizontalCheck, verticalCheck, diagonalCheck, checkFull };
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
    let player1 = newPlayer(p1Name, 'X');
    let player2 = newPlayer(p2Name, 'O');
    player1.toggleActive();
    const switchTurn = function() {
        this.player1.toggleActive();
        this.player2.toggleActive();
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
    return { gameboard, player1, player2, switchTurn, findWinner };
}

let game = makeGame('Timmy', 'Josh');