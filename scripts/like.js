<<<<<<< HEAD
<<<<<<< HEAD
=======
/* Required class names from the starter project:
   .like-icon, .card__like-button, .card__icon-button, .is-liked, .button__text
=======
>>>>>>> 64e9a8916e5d0ed0b6eaa1f6426ea664a40ea47e
/* этот скрипт использует такие имена классов:
✦ like-icon — для svg-иконки анимированного сердца
✦ card__like-button — для кнопки Like рядом с иконкой
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ is-liked — для обозначения состояния лайкнутой иконки в виде сердца
✦ button__text — для обозначения текстового элемента внутри кнопки
Если эти классы поменять в HTML, скрипт перестанет работать. Будьте аккуратны.
<<<<<<< HEAD
=======
/* Required class names from the starter project:
   .like-icon, .card__like-button, .card__icon-button, .is-liked, .button__text
>>>>>>> 85b5713 (Initial commit)
=======
>>>>>>> c78367af524da78b2cd6481b0bcde466d60eea48
>>>>>>> 64e9a8916e5d0ed0b6eaa1f6426ea664a40ea47e
*/

const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');
<<<<<<< HEAD
<<<<<<< HEAD
=======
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
=======
>>>>>>> 64e9a8916e5d0ed0b6eaa1f6426ea664a40ea47e

iconButtonArray.forEach((iconButton, index) => {
  iconButton.onclick = () =>
    toggleIsLiked(likeHeartArray[index], likeButtonArray[index]);
});

likeButtonArray.forEach((button, index) => {
  button.onclick = () => toggleIsLiked(likeHeartArray[index], button);
});

function toggleIsLiked(heart, button) {
  heart.classList.toggle('is-liked');
  setButtonText(heart, button);
}

function setButtonText(heart, button) {
  if ([...heart.classList].includes('is-liked')) {
    setTimeout(
      () => (button.querySelector('.button__text').textContent = 'Unlike'),
      500
    );
  } else {
    setTimeout(
      () => (button.querySelector('.button__text').textContent = 'Like'),
      500
    );
  }
<<<<<<< HEAD
=======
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
>>>>>>> 85b5713 (Initial commit)
=======
>>>>>>> c78367af524da78b2cd6481b0bcde466d60eea48
>>>>>>> 64e9a8916e5d0ed0b6eaa1f6426ea664a40ea47e
}
