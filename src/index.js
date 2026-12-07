import { insertHome as home } from "./home.js";
import { insertMenu as menu } from "./menu.js";
import { insertAbout as about } from "./about.js";
import "./home.css";
import "./menu.css";
import "./about.css";

const content = document.querySelector("#content");

function clearContent() {
  while (content.firstChild) {
    content.removeChild(content.firstChild);
  }
}

document.querySelector("#home").addEventListener("click", () => {
  clearContent();
  home();
});

document.querySelector("#menu").addEventListener("click", () => {
  clearContent();
  menu();
});

document.querySelector("#about").addEventListener("click", () => {
  clearContent();
  about();
});

home();