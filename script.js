/* ============================================
   PORTFOLIO JAVASCRIPT
   Edit data in the portfolioData object below
   ============================================ */

/* ============================================
   EDITABLE CONTENT DATA
   Edit this object to customize your portfolio
   ============================================ */
const portfolioData = {
  // Your basic info - Edit these values
  name: "NITISH KUMAR SINGH",
  title: "Cloud Engineer",
  initials: "NS", // For avatar placeholder (first letters of your name)
  location: "Biratnagar, Nepal",
  email: "nitis6176@gmail.com",
  availability: "Available for freelance work",
  bio: [
  "I am Nitish, a passionate and dedicated B.Tech Computer Science Engineering student specializing in Full Stack Development. I have a strong foundation in web technologies including HTML5, CSS3, JavaScript, and React, along with hands-on experience using Git and GitHub for version control.",
"I am highly interested in building modern, responsive, and user-friendly web applications. I enjoy solving real-world problems through code and continuously strive to improve my technical and problem-solving skills. My goal is to start my career as a Full Stack Developer, gain industry experience, and gradually advance towards becoming a DevOps Engineer.",
"I am a quick learner, adaptable, and committed to continuous growth in the field of software development. I actively work on projects and practice coding to strengthen my development skills and stay updated with the latest technologies.",
  ],
    
  
  // Skills - Add/remove/edit skills here
  skills: [
    { name: "HTML5", level: 95, icon: "fab fa-html5" },
    { name: "CSS3", level: 90, icon: "fab fa-css3-alt" },
    { name: "JavaScript", level: 85, icon: "fab fa-js" },
    { name: "React", level: 80, icon: "fab fa-react" },
    { name: "Python", level: 70, icon: "fab fa-python" },
    { name: "Git", level: 85, icon: "fab fa-git-alt" },
  ],
  
  // Qualifications - Add/remove/edit education here
  qualifications: [
    {
      school: "SRMIST",
      degree: "Bachelor's Degree in Computer Science",
      year: "2025 - 2029",
      description: "Graduated with honors. Focused on web development and Cloud Computing."
    },
    {
      school: "Greenland",
      degree: "High School",
      year: "2023 - 2025",
      description: "Specialized in Mathematics and Computer Science. Graduated with distinction."
    }
  ],
  
  // Projects - Add/remove/edit projects here (optional)
  projects: [
    {
      title: "Project Name",
      description: "A brief description of the project. Explain what you built and what technologies you used.",
      tags: ["HTML", "CSS", "JavaScript"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "Another Project",
      description: "Description of another project. Mention the problem you solved and the impact it had.",
      tags: ["React", "Node.js", "MongoDB"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "Third Project",
      description: "Description of your third project. Highlight your role and key achievements.",
      tags: ["Python", "Django", "PostgreSQL"],
      liveLink: "#",
      githubLink: "#"
    }
  ],
  
  // Social links - Edit your social media URLs
  social:{
    github: "https://github.com/Nitish-singh123",
    linkedin: "https://www.linkedin.com/in/nitishsinghstack/",
    twitter: "https://x.com/Nitis_Singh1432",
    email: "nitis6176@gmail.com",
  }
};

/* ============================================
   THEME MANAGEMENT
   ============================================ */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
  if (theme === 'dark') {
    themeIcon.className = 'fas fa-sun';
  } else {
    themeIcon.className = 'fas fa-moon';
  }
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
});

/* ============================================
   STICKY NAVIGATION
   ============================================ */
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 70) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

/* ============================================
   MOBILE MENU
   ============================================ */
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

function toggleMobileMenu() {
  mobileToggle.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  mobileOverlay.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

mobileToggle.addEventListener('click', toggleMobileMenu);
mobileOverlay.addEventListener('click', toggleMobileMenu);

mobileLinks.forEach(link => {
  link.addEventListener('click', toggleMobileMenu);
});

/* ============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================ */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
});

/* ============================================
   POPULATE CONTENT FROM DATA
   ============================================ */
function populateContent() {
  // Hero section
  document.getElementById('heroName').textContent = portfolioData.name;
  document.getElementById('typingText').textContent = portfolioData.title;
  document.getElementById('heroDescription').textContent = portfolioData.heroDescription;
  document.getElementById('avatarPlaceholder').textContent = portfolioData.initials;
  
  // About section
  const bioContent = document.getElementById('bioContent');
  bioContent.innerHTML = portfolioData.bio.map(p => `<p>${p}</p>`).join('');
  document.getElementById('location').textContent = portfolioData.location;
  document.getElementById('email').textContent = portfolioData.email;
  document.getElementById('availability').textContent = portfolioData.availability;
  
  // Contact section
  document.getElementById('contactEmail').textContent = portfolioData.email;
  document.getElementById('contactLocation').textContent = portfolioData.location;
  
  // Footer
  document.getElementById('copyright').innerHTML = `&copy; ${new Date().getFullYear()} ${portfolioData.name}. All rights reserved.`;
  
  // Skills
  const skillsGrid = document.getElementById('skillsGrid');
  skillsGrid.innerHTML = portfolioData.skills.map(skill => `
    <div class="skill-card">
      <div class="skill-header">
        <div class="skill-icon">
          <i class="${skill.icon}"></i>
        </div>
        <span class="skill-name">${skill.name}</span>
      </div>
      <div class="skill-bar">
        <div class="skill-progress" data-level="${skill.level}"></div>
      </div>
      <div class="skill-percentage">${skill.level}%</div>
    </div>
  `).join('');
  
  // Qualifications
  const timeline = document.getElementById('timeline');
  timeline.innerHTML = portfolioData.qualifications.map(qual => `
    <div class="timeline-item">
      <div class="timeline-content">
        <div class="timeline-dot"></div>
        <span class="timeline-year">${qual.year}</span>
        <h3 class="timeline-school">${qual.school}</h3>
        <p class="timeline-degree">${qual.degree}</p>
        <p class="timeline-description">${qual.description}</p>
      </div>
    </div>
  `).join('');
  
  // Projects
  const projectsGrid = document.getElementById('projectsGrid');
  projectsGrid.innerHTML = portfolioData.projects.map(project => `
    <div class="project-card">
      <div class="project-image">
        <i class="fas fa-folder-open"></i>
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${project.liveLink}" class="project-link" target="_blank" aria-label="View live">
            <i class="fas fa-external-link-alt"></i>
          </a>
          <a href="${project.githubLink}" class="project-link" target="_blank" aria-label="View code">
            <i class="fab fa-github"></i>
          </a>
        </div>
      </div>
    </div>
  `).join('');
  
  // Social links
  const socialLinks = document.getElementById('socialLinks');
  let socialHtml = '';
  
  if (portfolioData.social.github) {
    socialHtml += `<a href="${portfolioData.social.github}" class="social-link" target="_blank" aria-label="GitHub">
      <i class="fab fa-github"></i>
    </a>`;
  }
  if (portfolioData.social.linkedin) {
    socialHtml += `<a href="${portfolioData.social.linkedin}" class="social-link" target="_blank" aria-label="LinkedIn">
      <i class="fab fa-linkedin-in"></i>
    </a>`;
  }
  if (portfolioData.social.twitter) {
    socialHtml += `<a href="${portfolioData.social.twitter}" class="social-link" target="_blank" aria-label="Twitter">
      <i class="fab fa-twitter"></i>
    </a>`;
  }
  if (portfolioData.social.email) {
    socialHtml += `<a href="mailto:${portfolioData.social.email}" class="social-link" aria-label="Email">
      <i class="fas fa-envelope"></i>
    </a>`;
  }
  
  socialLinks.innerHTML = socialHtml;
}

/* ============================================
   SCROLL REVEAL ANIMATION
   ============================================ */
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  
  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 150;
    
    if (elementTop < windowHeight - revealPoint) {
      element.classList.add('active');
    }
  });
}

/* ============================================
   SKILL BAR ANIMATION
   ============================================ */
function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  
  skillBars.forEach(bar => {
    const barTop = bar.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (barTop < windowHeight - 100) {
      const level = bar.getAttribute('data-level');
      bar.style.width = level + '%';
    }
  });
}

/* ============================================
   FORM HANDLING
   ============================================ */
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Reset errors
  document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
  
  // Get values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  
  let isValid = true;
  
  // Validate name
  if (!name) {
    document.getElementById('nameError').textContent = 'Please enter your name';
    isValid = false;
  }
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    document.getElementById('emailError').textContent = 'Please enter your email';
    isValid = false;
  } else if (!emailRegex.test(email)) {
    document.getElementById('emailError').textContent = 'Please enter a valid email';
    isValid = false;
  }
  
  // Validate message
  if (!message) {
    document.getElementById('messageError').textContent = 'Please enter your message';
    isValid = false;
  }
  
  if (isValid) {
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    
    // Simulate form submission (replace with actual backend)
    setTimeout(() => {
      submitBtn.classList.remove('loading');
      document.getElementById('formSuccess').classList.add('show');
      contactForm.reset();
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        document.getElementById('formSuccess').classList.remove('show');
      }, 5000);
    }, 1500);
  }
});

/* ============================================
   INITIALIZATION
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  populateContent();
  revealOnScroll();
  animateSkillBars();
  
  window.addEventListener('scroll', () => {
    revealOnScroll();
    animateSkillBars();
  });
});