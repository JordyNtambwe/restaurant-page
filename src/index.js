import homePage from "./home.js";
import menuPage from "./menu.js";
import contactPage from "./contact.js";

const content = document.querySelector('#content')
const homeBtn = document.querySelector(".home-btn");
const menuBtn = document.querySelector(".menu-btn");
const contactBtn = document.querySelector(".contact-btn");

function switchTabs (tab) {
  content.textContent = '';
  tab();
};

homeBtn.addEventListener('click', () => switchTabs(homePage))
menuBtn.addEventListener('click', () => switchTabs(menuPage))
contactBtn.addEventListener('click', () => switchTabs(contactPage))

switchTabs(homePage);

