
export const insertMenu = () => {
  const content = document.querySelector("#content");

  const menu = document.createElement("ol");
  const items = [
    "Classic cheeseburger — $12",
    "Crispy chicken sandwich — $13",
    "Garden salad — $10",
    "Chocolate brownie — $6",
  ];

  items.forEach((item) => {
    const menuItem = document.createElement("li");
    menuItem.textContent = item;
    menu.appendChild(menuItem);
  });

  content.appendChild(menu);
};
