// ==========================================
// NOVATRIX Website + Supabase Backend
// ==========================================

console.log("NOVATRIX Technologies is running!");

// ===== SUPABASE CONFIG =====
const SUPABASE_URL = "https://aqoxefntvmvtdrjokfvv.supabase.co";
const SUPABASE_KEY = "sb_publishable_LoIIvX1SYVNvLwrOW04rFQ_GVDyDg0h";

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_KEY);

// ===== MOBILE NAVIGATION =====
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const isOpen = navLinks.classList.contains("active");
  menuBtn.textContent = isOpen ? "✕" : "☰";
  menuBtn.setAttribute("aria-expanded", isOpen);
});

const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ===== SERVICE CARDS =====
const cards = document.querySelectorAll(".card");
cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.style.borderColor = "#00D4FF";
  });
});

// ===== CONTACT FORM (Supabase) =====
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const { error } = await db.from("contact_messages").insert({
    name,
    email,
    message,
  });

  if (error) {
    alert("ስህተት: " + error.message);
  } else {
    alert("መልእክትህ በተሳካ ሁኔታ ተልኳል! ✅");
    contactForm.reset();
  }
});

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll(
  ".section-subtitle, .section h2, .section > p, .card, .contact-form"
);

revealElements.forEach((element) => {
  element.classList.add("js-reveal");
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((element) => {
  observer.observe(element);
});

// ===== SCROLL PROGRESS BAR =====
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  scrollProgress.style.width = progress + "%";
});

// ===== BACK TO TOP BUTTON =====
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== ACTIVE NAVIGATION =====
const pageSections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
  let currentSection = "";
  pageSections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });
  navItems.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

// ===== DARK / LIGHT MODE =====
const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("novatrix-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-mode");
  themeBtn.textContent = "🌙";
  themeBtn.setAttribute("aria-label", "Switch to dark mode");
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  if (isLight) {
    themeBtn.textContent = "🌙";
    localStorage.setItem("novatrix-theme", "light");
    themeBtn.setAttribute("aria-label", "Switch to dark mode");
  } else {
    themeBtn.textContent = "☀️";
    localStorage.setItem("novatrix-theme", "dark");
    themeBtn.setAttribute("aria-label", "Switch to light mode");
  }
});

// ===== LOADING SCREEN =====
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  loader.classList.add("hide");
});

// ===== FAQ ACCORDION =====
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

// ===== ANIMATED STATISTICS COUNTER =====
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      let current = 0;
      const increment = Math.ceil(target / 100);

      const updateCounter = () => {
        current += increment;
        if (current > target) current = target;
        counter.textContent = current + "+";
        if (current < target) requestAnimationFrame(updateCounter);
      };

      updateCounter();
      counterObserver.unobserve(counter);
    }
  });
}, { threshold: 0.5 });

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

// ===== CUSTOM CURSOR =====
const customCursor = document.getElementById("customCursor");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.addEventListener("mousemove", (event) => {
    customCursor.style.left = event.clientX + "px";
    customCursor.style.top = event.clientY + "px";
  });

  const clickableElements = document.querySelectorAll("a, button");
  clickableElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
      customCursor.classList.add("active");
    });
    element.addEventListener("mouseleave", () => {
      customCursor.classList.remove("active");
    });
  });
}

// ===== NEWSLETTER FORM (Supabase) =====
const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("newsletterEmail").value;
  const message = document.getElementById("newsletterMessage");

  const { error } = await db
    .from("newsletter_subscribers")
    .insert({ email });

  if (error) {
    message.textContent = "ስህተት: " + error.message;
  } else {
    message.textContent = "አመሰግናለሁ! በተሳካ ሁኔታ ተመዝግበሃል ✅";
    newsletterForm.reset();
  }
});

// ===== WEBSITE SEARCH =====
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");
const searchableSections = document.querySelectorAll("main section[id]");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const searchText = searchInput.value.trim().toLowerCase();
  let foundSection = null;

  searchableSections.forEach((section) => {
    const sectionText = section.textContent.toLowerCase();
    if (!foundSection && sectionText.includes(searchText)) {
      foundSection = section;
    }
  });

  if (foundSection) {
    searchMessage.textContent = "Result found!";
    foundSection.scrollIntoView({ behavior: "smooth" });
  } else {
    searchMessage.textContent = "No results found!";
  }
});

// ===== IMAGE SLIDER =====
const slides = document.querySelectorAll(".slide");
const nextSlide = document.getElementById("nextSlide");
const prevSlide = document.getElementById("prevSlide");
const sliderDots = document.getElementById("sliderDots");

let currentSlide = 0;
let sliderTimer;

slides.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.className = "slider-dot";
  dot.addEventListener("click", () => {
    showSlide(index);
    restartSlider();
  });
  sliderDots.appendChild(dot);
});

const dots = document.querySelectorAll(".slider-dot");

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

nextSlide.addEventListener("click", () => {
  showSlide(currentSlide + 1);
  restartSlider();
});

prevSlide.addEventListener("click", () => {
  showSlide(currentSlide - 1);
  restartSlider();
});

function startSlider() {
  sliderTimer = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 4000);
}

function restartSlider() {
  clearInterval(sliderTimer);
  startSlider();
}

showSlide(0);
startSlider();

// ===== LOGIN / SIGN UP (Supabase) =====
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const accountMessage = document.getElementById("accountMessage");

loginTab.addEventListener("click", () => {
  loginForm.classList.remove("hidden");
  signupForm.classList.add("hidden");
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  accountMessage.textContent = "";
});

signupTab.addEventListener("click", () => {
  signupForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  accountMessage.textContent = "";
});

// SIGN UP
signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  const { data, error } = await db.auth.signUp({ email, password });

  if (error) {
    accountMessage.textContent = "ስህተት: " + error.message;
    return;
  }

  if (data.user) {
    await db.from("profiles").insert({
      id: data.user.id,
      full_name: name,
      email: email,
    });
  }

  accountMessage.textContent =
    "መዝገብ ተፈጥሯል! ኢሜይልህን አረጋግጥ ✅";
  signupForm.reset();
});

// LOGIN
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const { error } = await db.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    accountMessage.textContent = "ስህተት: " + error.message;
    return;
  }

  accountMessage.textContent = "በተሳካ ሁኔታ ገብተሃል ✅";
  loginForm.reset();
  unlockWebsite();
  
  logoutBtn.style.display = "block";
});
// ===== CHECK IF USER IS LOGGED IN =====
const protectedContent = document.getElementById("protectedContent");

db.auth.getSession().then(({ data: { session } }) => {
  if (session) {
    // ተጠቃሚው ገብቷል — ዌብሳይቱን አሳይ
    protectedContent.style.display = "block";
  } else {
    // አልገባም — ወደ Account ክፍል ሂድ
    protectedContent.style.display = "none";
    document.getElementById("account").scrollIntoView();
  }
});

// ሲገባ ወዲያውኑ ዌብሳይቱን አሳይ
db.auth.onAuthStateChange((event, session) => {
  if (session) {
    protectedContent.style.display = "block";
  } else {
    protectedContent.style.display = "none";
  }
});
// ===== LOGIN GATE (ተጠቃሚ ካልገባ ዋናውን ዌብሳይት ደብቅ) =====
function lockWebsite() {
  document.body.classList.add("locked");
}

function unlockWebsite() {
  document.body.classList.remove("locked");
}

db.auth.getSession().then(({ data: { session } }) => {
  if (session) {
    unlockWebsite();
  } else {
    lockWebsite();
    document.getElementById("account").scrollIntoView();
  }
});
// ===== LOGOUT (ቀላልና የተረጋገጠ) =====
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  // ተጠቃሚው መግባቱን ሲያረጋግጥ ቁልፉን አሳይ
  db.auth.getSession().then(({ data: { session } }) => {
    logoutBtn.style.display = session ? "block" : "none";
  });
  
  // ሲጫን አስወጣ
  logoutBtn.addEventListener("click", async () => {
    const { error } = await db.auth.signOut();
    
    if (error) {
      alert("ስህተት: " + error.message);
      return;
    }
    
    // ወደ Login ገጽ ተመልስ
    window.location.reload();
  });
}