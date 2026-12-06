const container = document.querySelector('.game_collection');
const cards = Array.from(container.querySelectorAll('a'));
const stepHeight = 250;
let currentActiveIndex = 0;

container.style.setProperty('--scroll-track', `${(cards.length - 1) * stepHeight}px`);

function updateStack() {
  const firstImg = cards[0].querySelector('img');
  const cardHeight = firstImg.offsetHeight || (window.innerHeight - 280);
  const maxScroll = container.scrollHeight - container.clientHeight;
  const progress = maxScroll > 0 ? container.scrollTop / maxScroll : 0;

  currentActiveIndex = Math.min(
    cards.length - 1,
    Math.floor(progress * cards.length)
  );

  const maxTopSpace = 60;
  const topPeek = currentActiveIndex > 0 ? Math.min(20, maxTopSpace / currentActiveIndex) : 20;

  const remaining = cards.length - 1 - currentActiveIndex;
  const availableBottom = Math.max(0, container.clientHeight - (currentActiveIndex * topPeek) - cardHeight - 4);
  const bottomPeek = remaining > 0 ? Math.min(24, availableBottom / remaining) : 24;

  cards.forEach((card, i) => {
    const img = card.querySelector('img');
    card.style.zIndex = i + 1;

    let y = 0;
    if (i <= currentActiveIndex) {
      y = i * topPeek;
    } else {
      y = (currentActiveIndex * topPeek) + cardHeight + (i - currentActiveIndex - 1) * bottomPeek;
    }

    img.style.transform = `translateY(${y}px)`;
  });
}

cards.forEach((card, i) => {
  card.addEventListener('click', (e) => {
    if (i !== currentActiveIndex) {
      e.preventDefault();
      const maxScroll = container.scrollHeight - container.clientHeight;
      container.scrollTo({
        top: (i / (cards.length - 1)) * maxScroll,
        behavior: 'smooth'
      });
    }
  });
});

container.addEventListener('scroll', updateStack);
window.addEventListener('resize', updateStack);
window.addEventListener('load', updateStack);

const firstImg = cards[0].querySelector('img');
if (firstImg.complete) {
  updateStack();
} else {
  firstImg.addEventListener('load', updateStack);
}
updateStack();
