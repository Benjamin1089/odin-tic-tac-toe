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

let gameboard = makeGameboard();
let player1 = newPlayer('Timmy', 'X');
let player2 = newPlayer('Jimmy', 'O');