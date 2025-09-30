const board = document.querySelectorAll('.cell');
    const status = document.getElementById('status');
    const scoreX = document.getElementById('scoreX');
    const scoreO = document.getElementById('scoreO');
    const scoreDraw = document.getElementById('scoreDraw');
    const newGameBtn = document.getElementById('newGame');
    const resetScoreBtn = document.getElementById('resetScore');

    let currentPlayer = 'X';
    let gameActive = true;
    let gameBoard = ["", "", "", "", "", "", "", "", ""];
    let scores = { X: 0, O: 0, Draw: 0 };

    const winPatterns = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    function checkWinner() {
      for (let pattern of winPatterns) {
        const [a,b,c] = pattern;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
          gameActive = false;
          status.textContent = `Player ${gameBoard[a]} wins!`;
          scores[gameBoard[a]]++;
          updateScores();
          return true;
        }
      }
      if (!gameBoard.includes("")) {
        gameActive = false;
        status.textContent = "It's a Draw!";
        scores.Draw++;
        updateScores();
        return true;
      }
      return false;
    }

    function updateScores() {
      scoreX.textContent = scores.X;
      scoreO.textContent = scores.O;
      scoreDraw.textContent = scores.Draw;
    }

    function handleClick(e) {
      const idx = e.target.dataset.index;
      if (!gameActive || gameBoard[idx] !== "") return;

      gameBoard[idx] = currentPlayer;
      e.target.textContent = currentPlayer;
      e.target.classList.add('taken');

      if (!checkWinner()) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        status.textContent = `Player ${currentPlayer}'s turn`;
      }
    }

    function newGame() {
      gameBoard = ["", "", "", "", "", "", "", "", ""];
      gameActive = true;
      currentPlayer = 'X';
      status.textContent = "Player X's turn";
      board.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('taken');
      });
    }

    function resetScores() {
      scores = { X: 0, O: 0, Draw: 0 };
      updateScores();
      newGame();
    }

    board.forEach(cell => cell.addEventListener('click', handleClick));
    newGameBtn.addEventListener('click', newGame);
    resetScoreBtn.addEventListener('click', resetScores);