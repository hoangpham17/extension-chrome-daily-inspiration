// ===== QUOTES =====
// Quotes are now loaded from quotes.js file

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const refreshBtn = document.getElementById("refresh");

let currentQuoteIndex = -1;

function getRandomQuote() {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * quotes.length);
  } while (newIndex === currentQuoteIndex && quotes.length > 1);
  
  currentQuoteIndex = newIndex;
  return quotes[currentQuoteIndex];
}

function fadeOutQuote() {
  return new Promise((resolve) => {
    quoteElement.classList.add('fade-out');
    authorElement.classList.add('fade-out');
    
    setTimeout(() => {
      resolve();
    }, 300);
  });
}

function fadeInQuote(content, author) {
  return new Promise((resolve) => {
    quoteElement.textContent = content;
    authorElement.textContent = author;
    
    quoteElement.classList.remove('fade-out');
    authorElement.classList.remove('fade-out');
    quoteElement.classList.add('fade-in');
    authorElement.classList.add('fade-in');
    
    setTimeout(() => {
      quoteElement.classList.remove('fade-in');
      authorElement.classList.remove('fade-in');
      resolve();
    }, 300);
  });
}

async function displayQuote() {
  // Disable button during animation
  refreshBtn.disabled = true;
  
  // Fade out current quote
  await fadeOutQuote();
  
  // Get new quote
  const { content, author } = getRandomQuote();
  
  // Fade in new quote
  await fadeInQuote(content, author);
  
  // Re-enable button
  refreshBtn.disabled = false;
}

// Add loading animation on initial load
function showLoadingAnimation() {
  quoteElement.textContent = "Loading inspiration...";
  authorElement.textContent = "Please wait";
  quoteElement.classList.add('loading');
}

// Remove loading animation
function hideLoadingAnimation() {
  quoteElement.classList.remove('loading');
}

// Load first quote immediately (no loading needed for local data)
displayQuote();

refreshBtn.addEventListener("click", displayQuote);

// ===== GOOGLE SEARCH =====
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

function searchGoogle() {
  const query = searchInput.value.trim();
  if (query) {
    // Add search animation
    searchBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      searchBtn.style.transform = 'scale(1)';
    }, 150);
    
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    window.open(url, '_blank');
    
    // Clear input after search
    searchInput.value = '';
  }
}

// Enhanced search functionality
searchBtn.addEventListener("click", searchGoogle);

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchGoogle();
  }
});

// Add focus effects
searchInput.addEventListener("focus", () => {
  searchInput.parentElement.style.transform = 'scale(1.02)';
});

searchInput.addEventListener("blur", () => {
  searchInput.parentElement.style.transform = 'scale(1)';
});

// Add typing animation
let typingTimeout;
searchInput.addEventListener("input", () => {
  clearTimeout(typingTimeout);
  searchInput.style.opacity = '0.8';
  
  typingTimeout = setTimeout(() => {
    searchInput.style.opacity = '1';
  }, 100);
});

// Add keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + K to focus search
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    searchInput.focus();
  }
  
  // Escape to clear search
  if (e.key === 'Escape' && document.activeElement === searchInput) {
    searchInput.value = '';
    searchInput.blur();
  }
});

searchInput.addEventListener("blur", () => {
  searchInput.placeholder = "Search Google";
});
