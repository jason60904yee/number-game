const board = document.getElementById("board");
const undoBtn = document.getElementById("undoBtn");
const resetBtn = document.getElementById("resetBtn");
const numberPopup = document.getElementById("numberPopup");
const numberButtons = document.getElementById("numberButtons");
const closePopup = document.getElementById("closePopup");

let cells = [];
let history = [];
let nextNumber = null;

// 建立 4x4 格子
for (let i = 0; i < 16; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  cell.dataset.index = i;
  cell.addEventListener("click", () => handleCellClick(i));
  board.appendChild(cell);
  cells.push(cell);
}

// 建立數字選擇按鈕
for (let i = 1; i <= 16; i++) {
  const btn = document.createElement("button");
  btn.textContent = i;
  btn.addEventListener("click", () => chooseStartNumber(i));
  numberButtons.appendChild(btn);
}

// 點格子
function handleCellClick(index) {
  if (cells[index].classList.contains("filled")) return;

  let number;
  if (history.length === 0) {
    // 第一步 → 顯示數字選擇
    numberPopup.style.display = "flex";
    numberPopup.dataset.target = index;
    return;
  } else {
    // 自動填入下一個數字
    number = nextNumber;
  }

  fillCell(index, number);
}

// 選擇起始數字
function chooseStartNumber(number) {
  const index = numberPopup.dataset.target;
  fillCell(index, number);

  nextNumber = number + 1;
  if (nextNumber > 16) nextNumber = 1;

  numberPopup.style.display = "none";
}

// 填入格子
function fillCell(index, number) {
  if (cells.some(cell => cell.textContent == number)) {
    alert("這個數字已經存在！");
    return;
  }

  cells[index].textContent = number;
  cells[index].classList.add("filled");
  history.push({ index, number });

  nextNumber = number + 1;
  if (nextNumber > 16) nextNumber = 1;
}

// 上一步
undoBtn.addEventListener("click", () => {
  if (history.length === 0) return;
  const lastMove = history.pop();
  cells[lastMove.index].textContent = "";
  cells[lastMove.index].classList.remove("filled");

  nextNumber = lastMove.number;
  if (history.length === 0) {
    nextNumber = null;
  }
});

// 重置
resetBtn.addEventListener("click", resetBoard);

function resetBoard() {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("filled");
  });
  history = [];
  nextNumber = null;
}

// 關閉彈窗
closePopup.addEventListener("click", () => {
  numberPopup.style.display = "none";
});
