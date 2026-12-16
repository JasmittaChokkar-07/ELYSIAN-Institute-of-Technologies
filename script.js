const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Department cards open a reusable information dialog.
const departmentModal = document.getElementById("departmentModal");
const modalTitle = document.getElementById("modalTitle");
document.querySelectorAll(".learn-more").forEach(button => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.dept;
    departmentModal.classList.add("open");
  });
});
document.getElementById("modalClose").addEventListener("click", () => departmentModal.classList.remove("open"));
departmentModal.addEventListener("click", event => {
  if (event.target === departmentModal) departmentModal.classList.remove("open");
});
document.getElementById("modalEnquire").addEventListener("click", () => departmentModal.classList.remove("open"));

// Front-end-only enquiry form demonstration.
document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formMessage").textContent =
    "Thank you! This demo form is working locally. Connect a backend to receive real enquiries.";
  event.target.reset();
});

// Simple campus assistant demo with suggested questions.
const chatPanel = document.getElementById("chatPanel");
const chatBody = document.getElementById("chatBody");
const chatInput = document.getElementById("chatInput");
document.getElementById("chatLauncher").addEventListener("click", () => chatPanel.classList.toggle("open"));
document.getElementById("chatClose").addEventListener("click", () => chatPanel.classList.remove("open"));

function addChatMessage(question) {
  const user = document.createElement("p");
  user.className = "user-message";
  user.textContent = question;
  chatBody.appendChild(user);

  const answer = document.createElement("p");
  answer.className = "bot-message";
  const q = question.toLowerCase();
  if (q.includes("department") || q.includes("course") || q.includes("academic")) {
    answer.textContent = "ELYSIAN's academic concept includes seven departments: AI & Data Science, CSE, IT, ECE, EEE, Mechanical and Civil Engineering.";
  } else if (q.includes("admission") || q.includes("apply") || q.includes("enquir")) {
    answer.textContent = "Visit the Admissions section and use the enquiry form. It is a local demo for now; a real admissions process needs an approved backend.";
  } else if (q.includes("campus") || q.includes("life") || q.includes("facilit")) {
    answer.textContent = "Explore Campus Life and Facilities for the prototype's gallery, learning spaces, student community and campus experience.";
  } else if (q.includes("placement") || q.includes("career")) {
    answer.textContent = "The Placements section describes career preparation, mentoring and interview practice. No real placement statistics have been published in this fictional concept.";
  } else {
    answer.textContent = "I can help you explore departments, admissions, campus life, facilities and placements. Try one of those topics!";
  }
  chatBody.appendChild(answer);
  chatBody.scrollTop = chatBody.scrollHeight;
}

document.querySelectorAll(".chat-choices button").forEach(button => {
  button.addEventListener("click", () => addChatMessage(button.dataset.question));
});
document.getElementById("chatSend").addEventListener("click", () => {
  const value = chatInput.value.trim();
  if (!value) return;
  addChatMessage(value);
  chatInput.value = "";
});
chatInput.addEventListener("keydown", event => {
  if (event.key === "Enter") document.getElementById("chatSend").click();
});

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".main-nav a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));

// Simple English / Tamil interface switch for the public website prototype.
const languageToggle = document.getElementById('languageToggle');
if (languageToggle) {
  const translations = {
    en: { nav:['Home','About','Academics','Admissions','Campus Life','Placements','Research','Facilities','Contact'], hero:'Where Innovation Meets Excellence', explore:'Explore ELYSIAN', discover:'Discover campus life', welcome:'WELCOME TO ELYSIAN', about:'Ideas become impact here.', academics:'Explore our departments', apply:'Make room for what\'s possible.', contact:'Your future could begin here.' },
    ta: { nav:['முகப்பு','எங்களைப் பற்றி','கல்வி','சேர்க்கை','வளாக வாழ்க்கை','வேலைவாய்ப்பு','ஆராய்ச்சி','வசதிகள்','தொடர்பு'], hero:'புதுமையும் சிறப்பும் இணையும் இடம்', explore:'ELYSIAN-ஐ அறியுங்கள்', discover:'வளாக வாழ்க்கையை அறியுங்கள்', welcome:'ELYSIAN-க்கு வரவேற்கிறோம்', about:'எண்ணங்கள் இங்கே செயலாகின்றன.', academics:'எங்கள் துறைகளை அறியுங்கள்', apply:'உங்கள் எதிர்காலத்தைத் தொடங்குங்கள்.', contact:'உங்கள் எதிர்காலம் இங்கே தொடங்கலாம்.' }
  };
  let current = localStorage.getItem('elysianPublicLanguage') || 'en';
  const original = {
    hero: document.querySelector('.hero h1'),
    explore: document.querySelector('.hero-actions .button-gold'),
    discover: document.querySelector('.hero-actions .button-outline'),
    welcome: document.querySelector('#about .eyebrow'),
    about: document.querySelector('#about h2'),
    academics: document.querySelector('#academics h2'),
    apply: document.querySelector('.admissions-banner h2'),
    contact: document.querySelector('.contact-intro h2')
  };
  function setPublicLanguage(lang) {
    current = lang; localStorage.setItem('elysianPublicLanguage', lang);
    const t = translations[lang];
    document.querySelectorAll('.main-nav a').forEach((a,i)=>{ if(t.nav[i]) a.textContent=t.nav[i]; });
    if(original.hero) original.hero.innerHTML = lang==='ta' ? t.hero : 'Where <em>Innovation</em><br>Meets Excellence';
    if(original.explore) original.explore.innerHTML = t.explore+' <span>→</span>';
    if(original.discover) original.discover.innerHTML = '<span class="play">▶</span> '+t.discover;
    if(original.welcome) original.welcome.textContent=t.welcome;
    if(original.about) original.about.innerHTML = lang==='ta' ? t.about : 'Ideas become impact <em>here.</em>';
    if(original.academics) original.academics.innerHTML = lang==='ta' ? t.academics : 'Explore our <em>departments</em>';
    if(original.apply) original.apply.innerHTML = lang==='ta' ? t.apply : 'Make room for<br><em>what\'s possible.</em>';
    if(original.contact) original.contact.innerHTML = lang==='ta' ? t.contact : 'Your future<br>could begin <em>here.</em>';
    languageToggle.textContent = lang==='en' ? 'தமிழ்' : 'English';
  }
  languageToggle.addEventListener('click',()=>setPublicLanguage(current==='en'?'ta':'en'));
  if(current==='ta') setPublicLanguage('ta');
}
