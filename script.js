const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");
const copyBtn = document.getElementById("copy-quote");

// Quotes array
const quotes = [
  { text: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory House" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
  { text: "Java is to JavaScript what car is to Carpet.", author: "Chris Heilmann" },
  { text: "Programs must be written for people to read.", author: "Harold Abelson" }
];

// Generate random quote
function generateQuote() {
  quoteEl.classList.add("fade");

  setTimeout(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteEl.textContent = `"${quotes[randomIndex].text}"`;
    authorEl.textContent = `— ${quotes[randomIndex].author}`;
    quoteEl.classList.remove("fade");
  }, 500);
}

// Copy quote
function copyQuote() {
  const textToCopy = `${quoteEl.textContent} ${authorEl.textContent}`;
  navigator.clipboard.writeText(textToCopy);

  copyBtn.textContent = "Copied!";
  setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1500);
}

// Event listeners
newQuoteBtn.addEventListener("click", generateQuote);
copyBtn.addEventListener("click", copyQuote);
