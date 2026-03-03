var board;
var score = 0;
var rows = 4;
var columns = 4;

window.onload = function() {
    setGame();
}

function setGame() {
    board = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ]

    

    // board = [
    //     [2, 2, 2, 2],
    //     [2, 2, 2, 2],
    //     [4, 4, 8, 8],
    //     [4, 4, 8, 8]
    // ]

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            //document - represents the entire webpage
            //createElement("div") - creates a brand new <div> element in memory
            let tile = document.createElement("div");
            //id - a unique identifier for the element
            //r and c are numbers. toString() - converts the number to a string
            tile.id = r.toString() + "-" + c.toString();
            let num = board[r][c];
            updateTile(tile, num);
            document.getElementById("box").append(tile);
        }
    }
    setNumber();
    setNumber();

}

function hasEmptyTile() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            if (board[r][c] == 0) {
                return true;
            }
        }
    }
    return false;
}

function setNumber() {
    if (!hasEmptyTile()) {
        alert("wasted ka betch like ladjet");
        return;
    }


    let found = false;
    while (!found) {
        //generate a random number between 0 and 3
        let r = Math.floor(Math.random() * rows);
        let c = Math.floor(Math.random() * columns);
        
        if (board[r][c] == 0) {
            let randomNum = Math.round(Math.random());
            let value = randomNum == 0 ? 2 : 4;
            board[r][c] = value;
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            tile.innerText = value.toString();
            tile.classList.add("x" + value.toString());
            found = true;
        }
    }
}

function updateTile(tile, num) {
    tile.innerText = "";
    tile.classList.value = ""; //clear the paking classlist 
    tile.classList.add("tile");

    if (num > 0) {
        tile.innerText = num;
        if (num <= 4096) {
            tile.classList.add("x" + num.toString());
        } else {
            tile.classList.add("x8192");
        }
    }
}

document.addEventListener("keyup", (e) => {
    if (e.code == "ArrowLeft") {
        slideLeft();
    } else if (e.code == "ArrowRight") {
        slideRight();
    } else if (e.code == "ArrowUp") {
        slideUp();
    } else if (e.code == "ArrowDown") {
        slideDown();
    }
    
     setNumber();
     document.getElementById("score").innerText = score.toString();
})

function filterZero(row) {
    return row.filter(num => num != 0); //filter out all the zeroes
}

function slide(row) {
    row = filterZero(row);
    for (let i = 0; i < row.length - 1; i++) {
        if (row[i] == row[i + 1]) {
            row[i] *= 2;
            row[i + 1] = 0;
                score += row[i];
        }
    }
    row = filterZero(row);
    while (row.length < columns) {
        row.push(0);
    }

    return row;
        
}

function slideLeft() {
    for (let r = 0; r < rows; r++) {
        let row = board[r];
        row = slide(row);
        board[r] = row;

        updateBoard(columns, r, null);
    }
}

function slideRight() {
    for (let r = 0; r < rows; r++) {
        let row = board[r];
        row.reverse();
        row = slide(row);
        row.reverse();
        board[r] = row;
        

        updateBoard(columns, r, null);
    }
}

function slideUp() {
    for (let c = 0; c < columns; c++) {
        let row = [board[0][c], board[1][c], board[2][c], board[3][c]];
        row = slide(row);
        board[0][c] = row[0];
        board[1][c] = row[1];
        board[2][c] = row[2];
        board[3][c] = row[3];
        
        updateBoard(rows, null, c);
    }
    
}

function slideDown() {
    for (let c = 0; c < columns; c++) {
        let row = [board[0][c], board[1][c], board[2][c], board[3][c]];
        row.reverse();
        row = slide(row);
        row.reverse();
        board[0][c] = row[0];
        board[1][c] = row[1];
        board[2][c] = row[2];
        board[3][c] = row[3];
        
        updateBoard(rows, null, c);
    }
}

function updateBoard(arr, r, c) {
    for (let i = 0; i < arr; i++) {
        let row = r??i;
        let col = c??i;
        let tile = document.getElementById(row.toString() + "-" + col.toString());
        let num = board[row][col];
        updateTile(tile, num); 
    }
}