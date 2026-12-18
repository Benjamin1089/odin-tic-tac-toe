function makeGameboard () {
    let board = ['','','','','','','','',''];
    return { board };
}

function newPlayer (playerName, letter) {
    let name = playerName;
    let side = letter;
    let active = false;
    return { name, side, active };
}

let gameboard = makeGameboard();
let player1 = newPlayer('Timmy', 'X');
let player2 = newPlayer('Jimmy', 'O');