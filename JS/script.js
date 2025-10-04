


// Word Counter with Advanced Features
function countWords() {
  let text = document.getElementById("textInput").value.trim();
  let words = text === "" ? 0 : text.split(/\s+/).length;
  let characters = text.length;
  let charactersNoSpaces = text.replace(/\s/g, '').length;
  let sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  let paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
  
  let result = `
    <div class="word-stats">
      <h4>Writing Statistics</h4>
      <p><strong>Words:</strong> ${words}</p>
      <p><strong>Characters:</strong> ${characters}</p>
      <p><strong>Characters (no spaces):</strong> ${charactersNoSpaces}</p>
      <p><strong>Sentences:</strong> ${sentences}</p>
      <p><strong>Paragraphs:</strong> ${paragraphs}</p>
      <p><strong>Average words per sentence:</strong> ${sentences > 0 ? (words / sentences).toFixed(1) : 0}</p>
    </div>
  `;
  
  document.getElementById("wordCount").innerHTML = result;
}

// Real-time word counting
document.addEventListener('DOMContentLoaded', function() {
  const textInput = document.getElementById('textInput');
  if (textInput) {
    textInput.addEventListener('input', countWords);
  }
});

// Enhanced Contact Form Validation
function validateForm() {
  let form = document.forms["contactForm"];
  let name = form["name"].value.trim();
  let email = form["email"].value.trim();
  let message = form["message"].value.trim();
  
  // Clear previous error messages
  clearErrorMessages();
  
  let isValid = true;
  
  // Name validation
  if (name === "") {
    showError("name", "Name is required");
    isValid = false;
  } else if (name.length < 2) {
    showError("name", "Name must be at least 2 characters long");
    isValid = false;
  }
  
  // Email validation
  if (email === "") {
    showError("email", "Email is required");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError("email", "Please enter a valid email address");
    isValid = false;
  }
  
  // Message validation
  if (message === "") {
    showError("message", "Message is required");
    isValid = false;
  } else if (message.length < 10) {
    showError("message", "Message must be at least 10 characters long");
    isValid = false;
  }
  
  if (isValid) {
    showSuccess("Form submitted successfully! Thank you for your message.");
    form.reset();
    return true;
  }
  
  return false;
}

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show error message
function showError(fieldName, message) {
  let field = document.getElementsByName(fieldName)[0];
  let errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.style.color = 'red';
  errorDiv.style.fontSize = '0.9rem';
  errorDiv.style.marginTop = '0.25rem';
  errorDiv.textContent = message;
  
  field.style.borderColor = 'red';
  field.parentNode.appendChild(errorDiv);
}

// Clear error messages
function clearErrorMessages() {
  let errorMessages = document.querySelectorAll('.error-message');
  errorMessages.forEach(msg => msg.remove());
  
  // Reset border colors
  let inputs = document.querySelectorAll('input, textarea');
  inputs.forEach(input => input.style.borderColor = '#ddd');
}

// Show success message
function showSuccess(message) {
  let successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.style.color = 'green';
  successDiv.style.fontSize = '1rem';
  successDiv.style.fontWeight = 'bold';
  successDiv.style.textAlign = 'center';
  successDiv.style.padding = '1rem';
  successDiv.style.backgroundColor = '#e8f5e9';
  successDiv.style.borderRadius = '5px';
  successDiv.style.margin = '1rem 0';
  successDiv.textContent = message;
  
  let form = document.forms["contactForm"];
  form.parentNode.insertBefore(successDiv, form);
  
  // Remove success message after 5 seconds
  setTimeout(() => {
    successDiv.remove();
  }, 5000);
}

// Text Analysis Tool
function analyzeText() {
  let text = document.getElementById("textInput").value.trim();
  if (text === "") {
    alert("Please enter some text to analyze");
    return;
  }
  
  let analysis = {
    readability: calculateReadability(text),
    wordFrequency: getWordFrequency(text),
    commonWords: getCommonWords(text)
  };
  
  displayAnalysis(analysis);
}

// Calculate readability score (simplified Flesch Reading Ease)
function calculateReadability(text) {
  let sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  let words = text.split(/\s+/).length;
  let syllables = countSyllables(text);
  
  if (sentences === 0 || words === 0) return 0;
  
  let score = 206.835 - (1.015 * (words / sentences)) - (84.6 * (syllables / words));
  return Math.max(0, Math.min(100, score));
}

// Count syllables (approximation)
function countSyllables(text) {
  let words = text.toLowerCase().split(/\s+/);
  let totalSyllables = 0;
  
  words.forEach(word => {
    if (word.length === 0) return;
    let syllables = word.match(/[aeiouy]+/g) || [];
    totalSyllables += syllables.length;
  });
  
  return totalSyllables;
}

// Get word frequency
function getWordFrequency(text) {
  let words = text.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/);
  let frequency = {};
  
  words.forEach(word => {
    if (word.length > 3) { // Only count words longer than 3 characters
      frequency[word] = (frequency[word] || 0) + 1;
    }
  });
  
  return frequency;
}

// Get most common words
function getCommonWords(text) {
  let frequency = getWordFrequency(text);
  let sorted = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  
  return sorted;
}

// Display analysis results
function displayAnalysis(analysis) {
  let resultDiv = document.getElementById("analysisResult");
  if (!resultDiv) {
    resultDiv = document.createElement('div');
    resultDiv.id = "analysisResult";
    resultDiv.className = "analysis-result";
    document.getElementById("wordCount").parentNode.appendChild(resultDiv);
  }
  
  let readabilityLevel = analysis.readability > 80 ? "Very Easy" :
                        analysis.readability > 60 ? "Easy" :
                        analysis.readability > 40 ? "Moderate" :
                        analysis.readability > 20 ? "Difficult" : "Very Difficult";
  
  let commonWordsHtml = analysis.commonWords.map(([word, count]) => 
    `<span class="word-tag">${word} (${count})</span>`
  ).join(' ');
  
  resultDiv.innerHTML = `
    <div class="analysis-section">
      <h4>Text Analysis</h4>
      <p><strong>Readability Score:</strong> ${analysis.readability.toFixed(1)}/100 (${readabilityLevel})</p>
      <p><strong>Most Common Words:</strong></p>
      <div class="word-cloud">${commonWordsHtml}</div>
    </div>
  `;
}

// Initialize page animations
document.addEventListener('DOMContentLoaded', function() {
  // Add fade-in animation to main content
  let main = document.querySelector('main');
  if (main) {
    main.classList.add('fade-in');
  }
  
  // Add slide-in animation to navigation
  let nav = document.querySelector('nav');
  if (nav) {
    nav.classList.add('slide-in');
  }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});