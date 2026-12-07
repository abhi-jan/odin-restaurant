
export const insertAbout = () => {
  const content = document.querySelector("#content");

  const description = document.createElement("p");
  description.style.paddingTop = "50px";
  description.textContent =
    "Monster Cafe began as a neighborhood spot for good food and good company. We serve familiar favorites in a relaxed space where everyone is welcome.";

  content.appendChild(description);
};
