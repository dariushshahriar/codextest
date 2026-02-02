const solution = [
  [1, 2, 3, 4, 5],
  [4, 5, 1, 2, 3],
  [2, 3, 4, 5, 1],
  [5, 1, 2, 3, 4],
  [3, 4, 5, 1, 2],
];

const puzzle = [
  [1, null, 3, null, 5],
  [null, 5, null, 2, null],
  [2, null, null, 5, 1],
  [null, 1, 2, null, null],
  [3, null, 5, 1, null],
];

const board = document.getElementById('board');
const message = document.getElementById('message');
const checkBtn = document.getElementById('check-btn');
const resetBtn = document.getElementById('reset-btn');
const hintBtn = document.getElementById('hint-btn');

const inputs = [];

function buildBoard() {
  board.innerHTML = '';
  inputs.length = 0;

  puzzle.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      const cell = document.createElement('div');
      cell.classList.add('cell');

      if (value) {
        cell.classList.add('fixed');
        cell.textContent = value;
      } else {
        const input = document.createElement('input');
        input.type = 'text';
        input.inputMode = 'numeric';
        input.maxLength = 1;
        input.dataset.row = rowIndex;
        input.dataset.col = colIndex;

        input.addEventListener('input', (event) => {
          const filtered = event.target.value.replace(/[^1-5]/g, '').slice(0, 1);
          event.target.value = filtered;
        });

        cell.appendChild(input);
        inputs.push(input);
      }

      board.appendChild(cell);
    });
  });

  message.textContent = 'موفق باشید!';
}

function getCurrentGrid() {
  return solution.map((row, rowIndex) =>
    row.map((_, colIndex) => {
      const given = puzzle[rowIndex][colIndex];
      if (given) {
        return given;
      }
      const input = inputs.find(
        (item) => Number(item.dataset.row) === rowIndex && Number(item.dataset.col) === colIndex,
      );
      return input?.value ? Number(input.value) : null;
    }),
  );
}

function clearErrors() {
  board.querySelectorAll('.cell').forEach((cell) => cell.classList.remove('error'));
}

function markErrors(grid) {
  clearErrors();
  grid.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      if (!value) {
        return;
      }
      const rowValues = row.filter((item) => item === value);
      const colValues = grid.map((item) => item[colIndex]).filter((item) => item === value);
      if (rowValues.length > 1 || colValues.length > 1 || value !== solution[rowIndex][colIndex]) {
        const index = rowIndex * 5 + colIndex;
        board.children[index].classList.add('error');
      }
    });
  });
}

function checkAnswer() {
  const grid = getCurrentGrid();
  let complete = true;

  grid.forEach((row) => {
    row.forEach((value) => {
      if (!value) {
        complete = false;
      }
    });
  });

  markErrors(grid);

  const correct = grid.every((row, rowIndex) =>
    row.every((value, colIndex) => value === solution[rowIndex][colIndex]),
  );

  if (correct) {
    message.textContent = 'آفرین! جدول را درست کامل کردید.';
    return;
  }

  if (!complete) {
    message.textContent = 'چند خانه هنوز خالی است.';
    return;
  }

  message.textContent = 'برخی خانه‌ها اشتباه هستند. دوباره تلاش کنید.';
}

function resetGame() {
  inputs.forEach((input) => {
    input.value = '';
  });
  clearErrors();
  message.textContent = 'بازی دوباره تنظیم شد.';
}

function giveHint() {
  const emptyInputs = inputs.filter((input) => !input.value);
  if (emptyInputs.length === 0) {
    message.textContent = 'تمام خانه‌ها پر شده‌اند.';
    return;
  }

  const randomInput = emptyInputs[Math.floor(Math.random() * emptyInputs.length)];
  const row = Number(randomInput.dataset.row);
  const col = Number(randomInput.dataset.col);
  randomInput.value = solution[row][col];
  message.textContent = 'یک خانه راهنمایی شد.';
}

checkBtn.addEventListener('click', checkAnswer);
resetBtn.addEventListener('click', resetGame);
hintBtn.addEventListener('click', giveHint);

buildBoard();
