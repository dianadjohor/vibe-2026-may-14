// Select DOM elements
const generateBtn = document.getElementById('generate-btn');
const randomNumberDisplay = document.getElementById('random-number-display');
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// --- Theme Management ---

/**
 * Initializes the theme based on local storage or system preference.
 */
const initTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    htmlElement.classList.add('theme-dark');
  } else {
    htmlElement.classList.remove('theme-dark');
  }
};

/**
 * Toggles the theme between light and dark and saves the preference.
 */
const toggleTheme = () => {
  const isDark = htmlElement.classList.toggle('theme-dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  
  // Optional: Add a subtle haptic feedback or sound effect here if desired
};

// --- Random Number Logic ---

/**
 * Generates a random number and updates the display with a simple animation feel.
 */
const generateRandomNumber = () => {
  // Add a small "loading" or "rolling" state
  randomNumberDisplay.style.opacity = '0.5';
  
  setTimeout(() => {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    randomNumberDisplay.textContent = randomNumber;
    randomNumberDisplay.style.opacity = '1';
  }, 150);
};

// --- Event Listeners ---

themeToggle.addEventListener('click', toggleTheme);
generateBtn.addEventListener('click', generateRandomNumber);

// Initialize
initTheme();
