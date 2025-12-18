const computer = document.querySelector(".computer img");
const player = document.querySelector(".player img");
const computerPoints = document.querySelector(".computerPoints");
const playerPoints = document.querySelector(".playerPoints");
const options = document.querySelectorAll(".options button");

const choices = ["STONE", "PAPER", "SCISSORS"];

options.forEach((option) => {
  option.addEventListener("click", () => {
    computer.classList.add("shakeComputer");
    player.classList.add("shakePlayer");

    setTimeout(() => {
      computer.classList.remove("shakeComputer");
      player.classList.remove("shakePlayer");

      const playerChoice = option.textContent.trim().toUpperCase();
      const computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

      player.src = `${playerChoice}Player.png`;
      computer.src = `${computerChoice}Computer.png`;

      let cPoints = parseInt(computerPoints.textContent);
      let pPoints = parseInt(playerPoints.textContent);

      if (playerChoice === computerChoice) {
      } else if (
        (playerChoice === "STONE" && computerChoice === "SCISSORS") ||
        (playerChoice === "PAPER" && computerChoice === "STONE") ||
        (playerChoice === "SCISSORS" && computerChoice === "PAPER")
      ) {
        playerPoints.textContent = pPoints + 1;
      } else {
        computerPoints.textContent = cPoints + 1;
      }
    }, 800);
  });
});
