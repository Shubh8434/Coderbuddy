// Random Quote Generator
const quotes = [
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { text: "Get busy living or get busy dying.", author: "Stephen King" },
  { text: "You have within you right now, everything you need to deal with whatever the world can throw at you.", author: "Brian Tracy" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "Do not wait to strike till the iron is hot; but make it hot by striking.", author: "William Butler Yeats" },
  { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" }
];

function getRandomQuote() {
  if (!quotes.length) {
    return { text: "No quotes available.", author: "" };
  }
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

function renderQuote() {
  const quoteObj = getRandomQuote();
  const container = document.getElementById('quote-container');
  if (!container) return;
  container.innerHTML = `
    <p class="quote-text">${quoteObj.text}</p>
    <p class="quote-author">— ${quoteObj.author}</p>
  `;
}

// Initial render on page load
document.addEventListener('DOMContentLoaded', renderQuote);

// Re‑render when the button is clicked
const btn = document.getElementById('new-quote-btn');
if (btn) {
  btn.addEventListener('click', renderQuote);
}
