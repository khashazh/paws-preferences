const cardStack = document.getElementById('card-stack');
const likeBtn = document.getElementById('likeBtn');
const dislikeBtn = document.getElementById('dislikeBtn');
const summary = document.getElementById('summary');
const summaryText = document.getElementById('summary-text');
const likedCatsContainer = document.getElementById('liked-cats');

let cats = [];
let currentIndex = 0;
let likedCats = [];

// Fetch 15 random cats
async function fetchCats() {
  for (let i = 0; i < 15; i++) {
    cats.push(`https://cataas.com/cat?random=${Math.random()}`);
  }
  renderCards();
}

// Render cards so that the first cat is on TOP
function renderCards() {
  cardStack.innerHTML = '';
  cats.forEach((cat, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.backgroundImage = `url('${cat}')`;
    card.style.zIndex = cats.length - index; // higher z-index for top cards
    cardStack.appendChild(card);
  });
}

function showSummary() {
  cardStack.style.display = 'none';
  document.querySelector('.buttons').style.display = 'none';
  summary.classList.remove('hidden');
  summaryText.textContent = `You liked ${likedCats.length} out of ${cats.length} cats 🐾`;

  likedCatsContainer.innerHTML = '';
  likedCats.forEach(url => {
    const img = document.createElement('img');
    img.src = url;
    likedCatsContainer.appendChild(img);
  });
}

function handleChoice(liked) {
  const topCard = cardStack.firstElementChild; // select TOP card (first in DOM)

  if (!topCard) return;

  topCard.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
  topCard.style.transform = liked
    ? 'translateX(150%) rotate(20deg)'
    : 'translateX(-150%) rotate(-20deg)';
  topCard.style.opacity = 0;

  if (liked) likedCats.push(cats[currentIndex]);
  currentIndex++;

  // Remove top card after animation
  setTimeout(() => {
    topCard.remove();
    if (currentIndex >= cats.length) {
      showSummary();
    }
  }, 400);
}

// Button events
likeBtn.addEventListener('click', () => handleChoice(true));
dislikeBtn.addEventListener('click', () => handleChoice(false));

// Swipe support
let startX = 0;

cardStack.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
});

cardStack.addEventListener('touchend', e => {
  const endX = e.changedTouches[0].clientX;
  const diff = endX - startX;
  if (diff > 50) {
    handleChoice(true);
  } else if (diff < -50) {
    handleChoice(false);
  }
});

fetchCats();
