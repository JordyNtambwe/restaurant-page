export default function contactPage () {

  const content = document.getElementById('content');

  const contacts = document.createElement('h1');
  contacts.classList.add('contact');
  contacts.textContent = 'Contacts'

  const mario = document.createElement('h3');
  mario.classList.add('mario');
  mario.textContent = 'Mario';

  const marioPosition = document.createElement('p');
  marioPosition.classList.add('marioPosition');
  marioPosition.style.fontWeight = 'normal';
  marioPosition.textContent = 'Owner';

  const marioNumber = document.createElement('p');
  marioNumber.classList.add('marioNumber');
  marioNumber.style.fontWeight = 'normal';
  marioNumber.textContent = '009-029-1997';

  const marioEmail = document.createElement('p');
  marioEmail.classList.add('marioEmail');
  marioEmail.style.fontWeight = 'normal';
  marioEmail.textContent = 'supermario@mushroomkingdom.com';

  mario.append(marioPosition, marioNumber, marioEmail);

  const link = document.createElement('h3');
  link.classList.add('link');
  link.textContent = 'Link';

  const linkPosition = document.createElement('p');
  linkPosition.classList.add('linkPosition');
  linkPosition.style.fontWeight = 'normal';
  linkPosition.textContent = 'Manager';

  const linkNumber = document.createElement('p');
  linkNumber.classList.add('linkNumber');
  linkNumber.style.fontWeight = 'normal';
  linkNumber.textContent = '011-021-1998';

  const linkEmail = document.createElement('p');
  linkEmail.classList.add('linkText');
  linkEmail.style.fontWeight = 'normal';
  linkEmail.textContent = 'thechosenone@hyrule.com';

  link.append(linkPosition, linkNumber, linkEmail);

  content.append(contacts, mario, link)
};