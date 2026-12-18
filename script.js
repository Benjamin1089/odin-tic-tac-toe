function makeGameboard () {
    let board = ['','','','','','','','',''];
    const updateBoard = function(position, value) {
        board[position] = value;
    }
    return { board, updateBoard };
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
    gameboard = makeGameboard();
    player1 = newPlayer(p1Name, 'X');
    player2 = newPlayer(p2Name, 'O');
    return { gameboard, player1, player2 };
}

let game = makeGame('Timmy', 'Josh');