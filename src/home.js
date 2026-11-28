export default function homePage () {

  const content = document.getElementById('content');

  const homeTitle = document.createElement('h1');
  homeTitle.classList.add('homeTitle');
  homeTitle.textContent = "Restaurant";

  const reviewTitle = document.createElement('h3');
  reviewTitle.classList.add('reviewTitle');
  reviewTitle.textContent = 'Reviews'

  const reviewText = document.createElement('p');
  reviewText.classList.add('reviewText');
  reviewText.style.fontWeight = 'normal';
  reviewText.textContent = "Best food I have ever eaten! It would even make Gordan Ramsay jealous! - Gordan Ramsay's wife";
  reviewTitle.append(reviewText);

  const hoursTitle = document.createElement('h3');
  hoursTitle.classList.add('hoursTitle');
  hoursTitle.textContent = 'Hours';

  const hoursText = document.createElement('p');
  hoursText.classList.add('hoursText');
  hoursText.style.fontWeight = 'normal';
  hoursText.textContent = 'Monday - Sunday: 12pm - 12am';
  hoursTitle.append(hoursText);

  const locationTitle = document.createElement('h3');
  locationTitle.classList.add('locationTitle');
  locationTitle.textContent = 'Location';

  const locationText = document.createElement('p');
  locationText.classList.add('locationText');
  locationText.style.fontWeight = 'normal';
  locationText.textContent = '7859 Park Street, Farnham, QC J2N 4R0';
  locationTitle.append(locationText);

  content.append(homeTitle, reviewTitle, hoursTitle, locationTitle);
};
