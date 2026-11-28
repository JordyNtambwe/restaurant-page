export default function menuPage() {

  const content = document.getElementById('content');

  const menu = document.createElement('h1');
  menu.classList.add('menu');
  menu.textContent = "Menu";

  const entrees = document.createElement('h2');
  entrees.classList.add('entrees');
  entrees.textContent = 'Entrees'

  const burger = document.createElement('h3');
  burger.classList.add('item1');
  burger.textContent = 'Burger'

  const burgerText = document.createElement('p');
  burgerText.classList.add('burgerText');
  burgerText.style.fontWeight = 'normal';
  burgerText.textContent = 'A seasoned beef patty on a toasted bun with classic toppings and a standard sauce.';
  burger.append(burgerText);

  const pizza = document.createElement('h3');
  pizza.classList.add('pizza');
  pizza.textContent = 'Pizza';

  const pizzaText = document.createElement('p');
  pizzaText.classList.add('pizzaText');
  pizzaText.style.fontWeight = 'normal';
  pizzaText.textContent = 'Traditional tomato sauce, melted mozzarella cheese, and savory cured pepperoni on a baked crust.';
  pizza.append(pizzaText);

  const sides = document.createElement('h2');
  sides.classList.add('sides');
  sides.textContent = 'Sides';

  const fries = document.createElement('h3');
  fries.classList.add('fries');
  fries.textContent = 'Fries'

  const friesText = document.createElement('p');
  friesText.classList.add('friesText');
  friesText.style.fontWeight = 'normal';
  friesText.textContent = 'Golden, crispy-on-the-outside and fluffy-on-the-inside potato fries seasoned with fine sea salt';
  fries.append(friesText);

  const onionRings = document.createElement('h3');
  onionRings.classList.add('fries');
  onionRings.textContent = 'Onion Rings'

  const onionRingsText = document.createElement('p');
  onionRingsText.classList.add('friesText');
  onionRingsText.style.fontWeight = 'normal';
  onionRingsText.textContent = 'White onions breaded and fried for a perfect crunch.';
  onionRings.append(onionRingsText);

  const beverages = document.createElement('h2');
  beverages.classList.add('sides');
  beverages.textContent = 'Beverages';

  const soda = document.createElement('p');
  soda.classList.add('soda');
  soda.style.fontWeight = 'normal';
  soda.textContent = 'Soda'

  const juice = document.createElement('p');
  juice.classList.add('juice');
  juice.style.fontWeight = 'normal';
  juice.textContent = 'Fresh Juice';
  beverages.append(soda, juice)

  content.append(menu, entrees, burger, pizza, sides, fries, onionRings, beverages);
};
