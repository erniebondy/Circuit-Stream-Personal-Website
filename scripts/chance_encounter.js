class Player {

  items = [];

  constructor() {
    this.level    = 1;
    this.hp       = 30;
    this.power    = getRandomNum(10, 3);
    this.defense  = getRandomNum(10, 3);
    this.exp      = 0;
    this.gold     = 0;
  }
}

class Enemy {
  constructor(hp, power, defense) {
    this.hp = hp;
    this.power = power;
    this.defense = defense;
  }

  imageName() {
    throw new Error("Abstract method 'imageName' must be implemented!");
  }
}

class Bat extends Enemy {

  name = "Bat";

  constructor() {
    const hp      = getRandomNum(10, 25);
    const power   = getRandomNum(2, 6);
    const defense = getRandomNum(1, 3);
    super(hp, power, defense);
  }

  imageName() {
    return "enemy_bat.png"
  }
}

class Rat extends Enemy {

  name = "Rat";

  constructor() {
    const hp      = getRandomNum(6, 12);
    const power   = getRandomNum(3, 8);
    const defense = getRandomNum(2, 5);
    super(hp, power, defense);
  }

  imageName() {
    return "enemy_rat.png"
  }
}

class Zombie extends Enemy {

  name = "Zombie";

  constructor() {
    const hp      = getRandomNum(15, 30);
    const power   = getRandomNum(5, 12);
    const defense = getRandomNum(5, 10);
    super(hp, power, defense);
  }

  imageName() {
    return "enemy_zombie.png"
  }
}

const newGameBtn  = document.getElementById("new-game");
const nextRoomBtn = document.getElementById("next-room");
const action1Btn  = document.getElementById("action1");
const action2Btn  = document.getElementById("action2");
const gameImg     = document.getElementById("game-image");
const msgTxt      = document.getElementById("message-queue");
const statsP      = document.getElementById("player-stats");

let player;
let enemy;
//const roomTypes = {"EMPTY": 0, "ENEMY": 1, "TREASURE": 2, "SHOP": 3};
const roomTypes = {"EMPTY": 0, "ENEMY": 1};
let playerRan   = false;

function showButton(btn) {
  btn.disabled = false;
  btn.hidden   = false;
}

function hideButton(btn, disableOnly = false) {
  btn.disabled = true;
  if(!disableOnly) 
    btn.hidden = true;
}

function getRandomNum(upper, lower = 0) {
  return Math.floor(Math.random() * (upper - lower)) + lower;
}

function generateRoom() {
  // Choose a random room type
  const idx = getRandomNum(Object.values(roomTypes).length);
  return Object.values(roomTypes)[idx];
}

function outputMessage(msg) {
  msgTxt.value = msg + "\n" + msgTxt.value;
}

function generateEmptyRoom() {
  
  // The player has a chance to find something
  const result = getRandomNum(1, 100);
  
  if( result <= 25 ) {
    // Nothing was found...
    outputMessage("The room is dark and empty. Nothing of use was found...");
    return;
  }

  if( result > 25 && result <= 50 ) {
    // Health potion
    const hp = getRandomNum(8, 2);
    player.hp += hp;
    outputMessage(`You found a health potion! You gain +${hp} hp!`);
    outputPlayerStats();
    return;
  }
  
  if( result > 50 ) {
    const gold = getRandomNum(100, 10);
    player.gold += gold;
    outputMessage(`The room is dark, you manage to spy $${gold}!`);
    outputPlayerStats();
    return;
  }
}

function generateEnemy() {
  
  const choice = getRandomNum(3);
  
  switch(choice) {
    case 0: return new Bat();
    case 1: return new Rat();
    case 2: return new Zombie(); 
  }

}

function displayImage(imgName) {
  gameImg.src = `imgs/${imgName}`;
}

function enemyAttack() {

  // Calculate damage
  let damage = enemy.power - player.defense;
  if (damage < 1) 
    damage = getRandomNum(2);

  // Deal damage
  player.hp -= damage;
  
  outputMessage(`Enemy deals ${damage} damage!`);
  outputPlayerStats();

  if (player.hp < 1) {
    outputMessage("GAME OVER");
    resetFightUI();
    hideButton(nextRoomBtn);
    displayImage("scene_game_over.png");
    return;
  }

}

function playerAttack() {

  // Calculate damage
  let damage = player.power - enemy.defense;

  if (damage < 1) 
    damage = getRandomNum(2);

  console.log("PLAYER RND DMG", damage);

  // Deal damage
  enemy.hp -= damage;
  outputMessage(`Player deals ${damage} damage! The ${enemy.name} has ${enemy.hp}HP.`);

  if (enemy.hp < 1) {
    const gold = getRandomNum(enemy.power*2, enemy.power);
    player.gold += gold;
    outputMessage(`Player won ${gold}`);
    outputPlayerStats();
    resetFightUI();
    return;
  }

  // Enemy attacks
  enemyAttack();

}

function playerRun() {

  const result = getRandomNum(2);
  console.log("playerRun ", result);
  if (result === 1) {
    outputMessage("Player runs away!");
    nextRoom();
    //playerRan = true;
  }
  else {
    outputMessage("Player cannot escape!");
    enemyAttack();
    //playerRan = false;
  }

}

function setFightUI() {

  // Configure UI
  showButton(action1Btn);
  showButton(action2Btn);
  hideButton(nextRoomBtn, true);
  action1Btn.textContent = "Attack!";
  action2Btn.textContent = "Run!";

  // Set action buttons
  action1Btn.addEventListener("click", playerAttack);
  action2Btn.addEventListener("click", playerRun);
}

function resetFightUI() {

  // Configure UI
  hideButton(action1Btn);
  hideButton(action2Btn);
  showButton(nextRoomBtn);
  action1Btn.textContent = "action1";
  action2Btn.textContent = "action2";

  // Unset action buttons
  try {
    action1Btn.removeEventListener("click", playerAttack);
    action2Btn.removeEventListener("click", playerRun);
  }
  catch {} // No need to catch any errors
}

function nextRoom() {
  
  resetFightUI();
  const roomType = generateRoom();
  
  switch(roomType) {
    case roomTypes.EMPTY:
      displayImage("scene_unknown.png");
      generateEmptyRoom();
      break;
    case roomTypes.ENEMY:
      enemy = generateEnemy();
      displayImage(enemy.imageName());
      setFightUI();
      outputMessage(`Oh no! A ${enemy.name} has appeared!`);     
      break;
    case roomTypes.SHOP:
      console.log("shop!");
      break;
    case roomTypes.TREASURE:
      console.log("treasure!");
      break;
  }
}

function outputPlayerStats() {
  statsP.textContent = `Player Stats: $${player.gold} ATK ${player.power} DEF ${player.defense} HP ${player.hp}`;
}

function newGame() {

  // Clear output
  msgTxt.value = "";

  // Reset Player
  player = new Player();
  outputPlayerStats();
  
  // Activate/Deactivate buttons
  showButton(nextRoomBtn);
  hideButton(action1Btn);
  hideButton(action2Btn);

  // Proceed to new room
  nextRoom();
}

newGameBtn.addEventListener("click", newGame);
nextRoomBtn.addEventListener("click", nextRoom);

window.addEventListener("load", () => {
  hideButton(nextRoomBtn);
  hideButton(action1Btn);
  hideButton(action2Btn);
  displayImage("start_screen.png");
});