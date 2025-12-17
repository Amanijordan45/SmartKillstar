// =================== HAMBURGER MENU ===================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelector('.nav-items');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  navItems.classList.toggle('active');
});

// =================== SEARCH FILTER ===================
const searchBar = document.querySelector('.search-bar');
const skillItems = document.querySelectorAll('.skill-item');

searchBar.addEventListener('input', () => {
  const filter = searchBar.value.toLowerCase();

  // Filter Skills
  skillItems.forEach(skill => {
    if(skill.textContent.toLowerCase().includes(filter)) {
      skill.style.display = '';
      skill.classList.add('animate'); // fade-in animation
    } else {
      skill.style.display = 'none';
      skill.classList.remove('animate');
    }
  });

  // Filter Ideas
  const ideas = document.querySelectorAll('#ideaList li');
  ideas.forEach(idea => {
    if(idea.textContent.toLowerCase().includes(filter)) {
      idea.style.display = '';
      idea.classList.add('animate'); // fade-in animation
    } else {
      idea.style.display = 'none';
      idea.classList.remove('animate');
    }
  });
});

// =================== PROGRESS BAR ANIMATION ===================
const progressFills = document.querySelectorAll('.progress-fill');

function animateProgress() {
  const windowHeight = window.innerHeight;
  progressFills.forEach(fill => {
    const top = fill.getBoundingClientRect().top;
    if(top < windowHeight - 100) {
      const progress = fill.getAttribute('data-progress');
      fill.style.width = progress;
    }
  });
}

window.addEventListener('scroll', animateProgress);
window.addEventListener('load', animateProgress);

// =================== VIDEO CARD ANIMATION ===================
const videoCards = document.querySelectorAll('.video-card');

function animateVideoCards() {
  const windowHeight = window.innerHeight;
  videoCards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if(top < windowHeight - 100) {
      card.classList.add('animate');
    }
  });
}

window.addEventListener('scroll', animateVideoCards);
window.addEventListener('load', animateVideoCards);

// =================== IDEA POSTING ===================
const postBtn = document.getElementById('postBtn');
const ideaInput = document.getElementById('ideaInput');
const ideaList = document.getElementById('ideaList');

postBtn.addEventListener('click', () => {
  const ideaText = ideaInput.value.trim();
  if(ideaText !== '') {
    const li = document.createElement('li');
    li.textContent = ideaText;
    li.classList.add('animate');
    ideaList.appendChild(li);
    ideaInput.value = '';
  }
});

// =================== SKILL CHECKBOX + DYNAMIC PROGRESS ===================
const skillChecks = document.querySelectorAll('.skill-check');

// Update progress bar for a checkbox
function updateProgress(checkbox, index) {
  const progress = progressFills[index].getAttribute('data-progress');
  fill = progressFills[index];
  fill.style.width = checkbox.checked ? progress : '0%';
}

// Load saved progress
function loadProgress() {
  skillChecks.forEach((checkbox, index) => {
    const skill = checkbox.getAttribute('data-skill');
    const saved = localStorage.getItem(`skill-${skill}`);
    checkbox.checked = saved === 'true';
    updateProgress(checkbox, index);
  });
}

// Add change event
skillChecks.forEach((checkbox, index) => {
  checkbox.addEventListener('change', () => {
    const skill = checkbox.getAttribute('data-skill');
    localStorage.setItem(`skill-${skill}`, checkbox.checked ? 'true' : 'false');
    updateProgress(checkbox, index);
  });
});

// Initialize
window.addEventListener('load', loadProgress);



// Dark/Light Mode Toggle
const themeToggle = document.getElementById('themeToggle');

function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️';
  } else {
    document.body.classList.remove('dark');
    themeToggle.textContent = '🌙';
  }
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
    themeToggle.textContent = '☀️';
  } else {
    localStorage.setItem('theme', 'light');
    themeToggle.textContent = '🌙';
  }
});

// Load theme on page load
window.addEventListener('load', loadTheme);


const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

loginForm.addEventListener('submit', function(e){
  e.preventDefault(); // Prevent actual form submission

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  // Here you can integrate EmailJS or any backend
  // For demo, just show a message
  message.style.color = 'green';
  message.textContent = `Login data sent! Email: ${email}`;

  // Reset form
  loginForm.reset();
});
