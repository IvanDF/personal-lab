import quotes from './quotes.js';

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function renderQuote() {
  const quote = getRandomQuote();
  const quoteText = document.getElementById('quote-text');
  const quoteMeta = document.getElementById('quote-meta');
  
  quoteText.textContent = quote.text;
  
  if (quote.author) {
    quoteMeta.textContent = `— ${quote.author}`;
  } else if (quote.language) {
    const langMap = {
      'it': 'Italiano',
      'es': 'Español',
      'en': 'English'
    };
    quoteMeta.textContent = langMap[quote.language] || '';
  }
}

document.addEventListener('DOMContentLoaded', renderQuote);
