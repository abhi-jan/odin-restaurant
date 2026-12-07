
import monsterImage from "./assets/monster-energy.jpg";

export const insertHome = () => {
  const content = document.querySelector("#content");

  const heading = document.createElement("h1");
  heading.textContent = "Welcome to Monster Cafe TM";

  const monster = document.createElement("img");
  monster.id = "monster";
  monster.src = monsterImage;
  monster.alt = "Monster Energy drink can";

  const discount = document.createElement("p");
  discount.id = "discount";
  discount.textContent = "White and Pink currently on 50% discount";


  content.appendChild(heading);
  content.appendChild(monster);
  content.appendChild(discount);
};
