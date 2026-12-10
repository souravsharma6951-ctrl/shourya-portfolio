
document.addEventListener('DOMContentLoaded', () => {

  // TIC TAC TOE
  const boardElement = document.getElementById('board');
  const status = document.getElementById('ticStatus');
  const reset = document.getElementById('reset');

  if (boardElement && status && reset) {
    const cells = [...boardElement.querySelectorAll('button')];
    let board = Array(9).fill('');
    let player = 'X';
    let finished = false;

    const wins = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    function result() {
      for (const [a,b,c] of wins) {
        if (board[a] && board[a] === board[b] && board[b] === board[c]) {
          return board[a];
        }
      }
      return board.every(Boolean) ? 'draw' : null;
    }

    cells.forEach((cell, i) => {
      cell.addEventListener('click', () => {
        if (finished || board[i]) return;

        board[i] = player;
        cell.textContent = player;
        cell.disabled = true;

        const won = result();

        if (won) {
          finished = true;
          status.textContent = won === 'draw'
            ? "It's a draw!"
            : `${won} wins!`;
          cells.forEach(c => c.disabled = true);
        } else {
          player = player === 'X' ? 'O' : 'X';
          status.textContent = `${player}'s turn`;
        }
      });
    });

    reset.addEventListener('click', () => {
      board = Array(9).fill('');
      player = 'X';
      finished = false;
      status.textContent = "X's turn";
      cells.forEach(c => {
        c.textContent = '';
        c.disabled = false;
      });
    });
  }

  // REACTION TEST
  const reaction = document.getElementById('reaction');
  const reactionText = document.getElementById('reactionText');
  const reactionHint = document.getElementById('reactionHint');
  const bestLabel = document.getElementById('best');

  if (reaction && reactionText && reactionHint && bestLabel) {
    let state = 'idle';
    let timer = null;
    let start = 0;
    let best = null;

    function show(s, title, hint) {
      state = s;
      reaction.classList.toggle('waiting', s === 'waiting');
      reaction.classList.toggle('ready', s === 'ready');
      reactionText.textContent = title;
      reactionHint.textContent = hint;
    }

    reaction.addEventListener('click', () => {
      if (['idle', 'result', 'early'].includes(state)) {
        clearTimeout(timer);
        show('waiting', 'Wait for blue...', 'TOO EARLY? TRY AGAIN');

        timer = setTimeout(() => {
          start = performance.now();
          show('ready', 'TAP NOW!', 'CLICK AS QUICKLY AS YOU CAN');
        }, 1400 + Math.random() * 2600);

      } else if (state === 'waiting') {
        clearTimeout(timer);
        show('early', 'Too soon!', 'CLICK TO TRY AGAIN');

      } else if (state === 'ready') {
        const ms = Math.round(performance.now() - start);
        best = best === null ? ms : Math.min(best, ms);
        bestLabel.textContent = `Best: ${best} ms`;
        show('result', `${ms} ms`, 'CLICK TO TRY AGAIN');
      }
    });
  }

});
