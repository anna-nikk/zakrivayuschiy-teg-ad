/* Required class names from the starter project:
   .like-icon, .card__like-button, .card__icon-button, .is-liked, .button__text
*/

const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');
const buttonTextTimers = new WeakMap();

iconButtonArray.forEach((iconButton, index) => {
  iconButton.addEventListener('click', () => {
    toggleIsLiked(likeHeartArray[index], likeButtonArray[index], iconButton);
  });
});

likeButtonArray.forEach((button, index) => {
  button.addEventListener('click', () => {
    toggleIsLiked(likeHeartArray[index], button, iconButtonArray[index]);
  });
});

function toggleIsLiked(heart, textButton, iconButton) {
  if (!heart || !textButton || !iconButton) {
    return;
  }

  const isLiked = heart.classList.toggle('is-liked');
  textButton.setAttribute('aria-pressed', String(isLiked));
  iconButton.setAttribute('aria-pressed', String(isLiked));
  setButtonText(isLiked, textButton);
}

function setButtonText(isLiked, button) {
  const textElement = button.querySelector('.button__text');

  if (!textElement) {
    return;
  }

  const previousTimer = buttonTextTimers.get(button);

  if (previousTimer) {
    window.clearTimeout(previousTimer);
  }

  const timer = window.setTimeout(() => {
    textElement.textContent = isLiked ? 'Unlike' : 'Like';
    buttonTextTimers.delete(button);
  }, 500);

  buttonTextTimers.set(button, timer);
}
