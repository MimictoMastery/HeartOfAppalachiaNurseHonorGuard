// Heart of Appalachia Nurse Honor Guard

const CONTACT_EMAIL = "heartofappalachianurses@gmail.com";

// MOBILE MENU
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("primary-nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// NIGHTINGALE LAMP
const lamp = document.getElementById("lamp");
const lampButton = document.getElementById("lamp-button");
const hero = document.getElementById("top");

if (lamp && lampButton && hero) {
  lampButton.addEventListener("click", () => {
    const isLit = lamp.classList.toggle("lit");
    hero.classList.toggle("lit", isLit);
    lampButton.setAttribute("aria-pressed", String(isLit));
    lampButton.querySelector("span:last-child").textContent = isLit ? "Extinguish the lamp" : "Light the lamp";
  });
}

// MEMORIAL TRIBUTES
// Add a nurse here ONLY with the family's permission.
const tributes = [
  // {
  //   name: "Nurse Name, RN",
  //   years: "1950 – 2026",
  //   story: "A family-approved remembrance."
  // }
];

const tributeList = document.getElementById("tribute-list");

if (tributeList && tributes.length > 0) {
  tributeList.innerHTML = "";

  tributes.forEach((nurse) => {
    const item = document.createElement("details");
    item.className = "memorial-item";

    const title = document.createElement("summary");
    title.textContent = nurse.name;

    const years = document.createElement("p");
    years.className = "memorial-years";
    years.textContent = nurse.years;

    const story = document.createElement("p");
    story.textContent = nurse.story;

    item.append(title, years, story);
    tributeList.appendChild(item);
  });
}

// FAMILY INQUIRY FORM
// This creates an email draft. It does not send anything automatically.
const form = document.getElementById("notify-form");
const formMessage = document.getElementById("form-message");

if (form && formMessage) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nurseName = document.getElementById("nurse-name");
    const yourName = document.getElementById("your-name");
    const contact = document.getElementById("contact");
    const notes = document.getElementById("notes");

    const requiredFields = [nurseName, yourName, contact];
    let allValid = true;

    requiredFields.forEach((field) => {
      const isEmpty = field.value.trim() === "";
      field.classList.toggle("error-border", isEmpty);
      field.setAttribute("aria-invalid", String(isEmpty));
      if (isEmpty) allValid = false;
    });

    if (!allValid) {
      formMessage.textContent = "Please complete the nurse's name, your name, and your contact information.";
      requiredFields.find((field) => field.value.trim() === "")?.focus();
      return;
    }

    const subject = `Nurse Honor Guard inquiry: ${nurseName.value.trim()}`;

    const body = [
      `Nurse's name: ${nurseName.value.trim()}`,
      `Your name: ${yourName.value.trim()}`,
      `Your contact information: ${contact.value.trim()}`,
      "",
      "Additional information:",
      notes.value.trim() || "None provided",
      "",
      "Please contact me about a possible tribute."
    ].join("\n");

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formMessage.textContent = "Your email application should open with your message. Please review it and press Send.";
  });
}

// SCROLL REVEAL
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
