(() => {
  const game = document.querySelector("[data-minesweeper]");
  if (!game) return;

  const size = 9;
  const mineCount = 10;
  const resetDelay = 2750;
  const directionKeys = {
    ArrowUp: [-1, 0],
    ArrowDown: [1, 0],
    ArrowLeft: [0, -1],
    ArrowRight: [0, 1],
  };

  game.innerHTML = `
    <div class="minesweeper__toolbar">
      <div class="minesweeper__counter">
        <span class="minesweeper__counter-label">Mines</span>
        <span data-mine-counter>10</span>
      </div>
      <button class="minesweeper__reset" type="button" aria-label="Reset Minesweeper">
        <span class="minesweeper__face" aria-hidden="true"></span>
      </button>
      <span class="minesweeper__timer" role="timer" aria-label="Elapsed time">00:00</span>
    </div>
    <p class="minesweeper__sr-only" id="minesweeper-instructions">
      Click or press Enter to reveal a square. Right-click or press F to toggle a flag.
      Use the arrow keys to move between squares.
    </p>
    <div class="minesweeper__board" role="group" aria-label="Minefield"
      aria-describedby="minesweeper-instructions"></div>
    <button class="minesweeper__flag-mode" type="button" aria-pressed="false">Flag mode</button>
    <p class="minesweeper__sr-only" role="status" data-game-status></p>
  `;

  const board = game.querySelector(".minesweeper__board");
  const resetButton = game.querySelector(".minesweeper__reset");
  const counter = game.querySelector("[data-mine-counter]");
  const timer = game.querySelector(".minesweeper__timer");
  const flagModeButton = game.querySelector(".minesweeper__flag-mode");
  const status = game.querySelector("[data-game-status]");
  const cells = Array.from({ length: size * size }, (_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "minesweeper__cell";
    button.tabIndex = index === 0 ? 0 : -1;
    button.dataset.index = index;

    const row = Math.floor(index / size);
    const column = index % size;
    const neighbors = [];
    for (let nearbyRow = Math.max(0, row - 1); nearbyRow <= Math.min(size - 1, row + 1); nearbyRow++) {
      for (let nearbyColumn = Math.max(0, column - 1); nearbyColumn <= Math.min(size - 1, column + 1); nearbyColumn++) {
        const nearbyIndex = nearbyRow * size + nearbyColumn;
        if (nearbyIndex !== index) neighbors.push(nearbyIndex);
      }
    }

    return {
      button,
      neighbors,
      position: `Row ${row + 1}, column ${column + 1}`,
      mine: false,
      adjacent: 0,
      revealed: false,
      flagged: false,
    };
  });
  board.append(...cells.map(({ button }) => button));

  let activeIndex = 0;
  let explodedIndex = -1;
  let revealedCount = 0;
  let state = "ready";
  let flagMode = false;
  let startedAt = 0;
  let timerInterval;
  let resetTimeout;

  function placeMines(firstIndex) {
    const protectedCells = new Set([firstIndex, ...cells[firstIndex].neighbors]);
    const candidates = cells.filter((_, index) => !protectedCells.has(index));

    for (let index = 0; index < mineCount; index++) {
      const chosenIndex = index + Math.floor(Math.random() * (candidates.length - index));
      [candidates[index], candidates[chosenIndex]] = [candidates[chosenIndex], candidates[index]];
      candidates[index].mine = true;
    }

    for (const cell of cells) {
      cell.adjacent = cell.neighbors.filter((index) => cells[index].mine).length;
    }
  }

  function updateTimer() {
    const totalSeconds = Math.floor((performance.now() - startedAt) / 1000);
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    const elapsed = `${minutes}:${seconds}`;
    if (timer.textContent !== elapsed) timer.textContent = elapsed;
  }

  function render() {
    game.dataset.state = state;
    counter.textContent = String(mineCount - cells.filter((cell) => cell.flagged).length);
    cells.forEach((cell, index) => {
      const { button, adjacent, mine, revealed, flagged, position } = cell;
      let appearance = "covered";
      let description = "covered";

      if (revealed) {
        appearance = "revealed";
        description = adjacent === 0 ? "empty" : `${adjacent} adjacent ${adjacent === 1 ? "mine" : "mines"}`;
      } else if (state === "lost" && index === explodedIndex) {
        appearance = "exploded";
        description = "exploded mine";
      } else if (state === "lost" && flagged && !mine) {
        appearance = "wrong-flag";
        description = "incorrect flag";
      } else if (flagged) {
        appearance = "flagged";
        description = "flagged";
      } else if (state === "lost" && mine) {
        appearance = "mine";
        description = "mine";
      }

      button.dataset.appearance = appearance;
      button.dataset.adjacent = revealed ? adjacent : "";
      button.textContent = revealed && adjacent > 0 ? adjacent : "";
      button.setAttribute("aria-label", `${position}, ${description}`);
      button.setAttribute("aria-disabled", String(revealed || state === "won" || state === "lost"));
    });
  }

  function setFlagMode(enabled) {
    flagMode = enabled;
    flagModeButton.setAttribute("aria-pressed", String(flagMode));
  }

  function reset() {
    clearInterval(timerInterval);
    clearTimeout(resetTimeout);
    state = "ready";
    explodedIndex = -1;
    revealedCount = 0;
    timer.textContent = "00:00";
    status.textContent = "";
    setFlagMode(false);

    for (const cell of cells) {
      cell.mine = false;
      cell.adjacent = 0;
      cell.revealed = false;
      cell.flagged = false;
    }

    render();
  }

  function finish(result) {
    state = result;
    clearInterval(timerInterval);
    updateTimer();

    if (result === "won") {
      for (const cell of cells) cell.flagged = cell.mine;
      status.textContent = "You won. A new board will appear in a moment.";
    } else {
      status.textContent = "You hit a mine. A new board will appear in a moment.";
    }

    resetTimeout = setTimeout(reset, resetDelay);
  }

  function reveal(index) {
    if (state === "won" || state === "lost") return;
    const cell = cells[index];
    if (cell.revealed || cell.flagged) return;

    if (state === "ready") {
      placeMines(index);
      state = "playing";
      startedAt = performance.now();
      timerInterval = setInterval(updateTimer, 250);
    }

    if (cell.mine) {
      explodedIndex = index;
      finish("lost");
    } else {
      const pending = [index];
      while (pending.length > 0) {
        const next = cells[pending.pop()];
        if (next.revealed || next.flagged) continue;
        next.revealed = true;
        revealedCount++;
        if (next.adjacent === 0) pending.push(...next.neighbors);
      }
      if (revealedCount === cells.length - mineCount) finish("won");
    }

    render();
  }

  function toggleFlag(index) {
    if (state === "won" || state === "lost" || cells[index].revealed) return;
    cells[index].flagged = !cells[index].flagged;
    render();
  }

  function setActiveCell(index) {
    cells[activeIndex].button.tabIndex = -1;
    activeIndex = index;
    cells[activeIndex].button.tabIndex = 0;
  }

  board.addEventListener("click", (event) => {
    const button = event.target.closest("[data-index]");
    if (!button) return;
    const index = Number(button.dataset.index);
    if (flagMode) toggleFlag(index);
    else reveal(index);
  });

  board.addEventListener("contextmenu", (event) => {
    const button = event.target.closest("[data-index]");
    if (!button) return;
    event.preventDefault();
    toggleFlag(Number(button.dataset.index));
  });

  board.addEventListener("focusin", (event) => {
    if (event.target.matches("[data-index]")) setActiveCell(Number(event.target.dataset.index));
  });

  board.addEventListener("keydown", (event) => {
    if (!event.target.matches("[data-index]")) return;
    const index = Number(event.target.dataset.index);

    if (event.key.toLowerCase() === "f" && !event.repeat) {
      event.preventDefault();
      toggleFlag(index);
    }

    const direction = directionKeys[event.key];
    if (!direction) return;
    event.preventDefault();
    const row = Math.floor(index / size) + direction[0];
    const column = index % size + direction[1];
    if (row >= 0 && row < size && column >= 0 && column < size) {
      cells[row * size + column].button.focus();
    }
  });

  resetButton.addEventListener("click", reset);
  flagModeButton.addEventListener("click", () => setFlagMode(!flagMode));
  reset();
})();
