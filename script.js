/* ============================================================
   Lab 3: Enhancing Personal Portfolio with JavaScript
   Student: Lhazom
   Description:
   Adds greeting, date/time, dark–light mode, and other interactivity
   without altering the Lab 2 layout or style.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ===== 1. Dynamic Greeting Based on Time ===== */
  const heroSection = document.querySelector(".hero");
  if (heroSection) {
    const greeting = document.createElement("p");
    greeting.className = "greeting";

    const now = new Date();
    const hour = now.getHours();
    let message = "";

    if (hour < 12) {
      message = "🌅 Good morning!";
    } else if (hour < 18) {
      message = "🌞 Good afternoon!";
    } else {
      message = "🌙 Good evening!";
    }

    greeting.textContent = message;
    greeting.style.fontSize = "1.3rem";
    greeting.style.marginTop = "10px";
    greeting.style.color = "#ff69b4";

    const heroHeading = heroSection.querySelector("h2");
    heroSection.insertBefore(greeting, heroHeading.nextSibling);
  }

  /* ===== 2. Show Current Date & Time (updates every second) ===== */
  const dateTime = document.createElement("p");
  dateTime.className = "dateTime";
  dateTime.style.fontSize = "1rem";
  dateTime.style.marginTop = "5px";
  dateTime.style.color = "#555";
  heroSection.appendChild(dateTime);

  const updateDateTime = () => {
    const now = new Date();
    dateTime.textContent = now.toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };
  updateDateTime();
  setInterval(updateDateTime, 1000);

  /* ===== 3. Toggle Favourite Song ===== */
  const showSongsBtn = document.getElementById("showSongs");
  const songBox = document.getElementById("songBox");
  if (showSongsBtn && songBox) {
    showSongsBtn.addEventListener("click", () => {
      songBox.classList.toggle("hidden");
    });
  }

  /* ===== 4. Dynamic Footer Year ===== */
  const footer = document.querySelector("footer p");
  if (footer) {
    const year = new Date().getFullYear();
    footer.textContent = `© ${year} Lhazom`;
  }

  /* ===== 5. Tagline Hover Effect ===== */
  const tagline = document.querySelector(".tagline");
  if (tagline) {
    tagline.addEventListener("mouseenter", () => {
      tagline.style.color = "#ff69b4";
    });
    tagline.addEventListener("mouseleave", () => {
      tagline.style.color = "";
    });
  }

  /* ===== 6. Back-to-Top Button ===== */
  const topBtn = document.createElement("button");
  topBtn.textContent = "↑";
  topBtn.id = "backToTop";
  topBtn.style.cssText = `
    position: fixed;
    right: 20px;
    bottom: 20px;
    background: #ff69b4;
    color: white;
    border: none;
    padding: 10px 14px;
    border-radius: 10px;
    cursor: pointer;
    display: none;
    z-index: 1000;
  `;
  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 200 ? "block" : "none";
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ===== 7. Dark / Light Mode Toggle ===== */
  const modeBtn = document.createElement("button");
  modeBtn.textContent = "🌙 Dark Mode";
  modeBtn.id = "modeToggle";
  modeBtn.style.cssText = `
    position: fixed;
    left: 20px;
    bottom: 20px;
    background: #222;
    color: #fff;
    border: none;
    padding: 8px 14px;
    border-radius: 10px;
    cursor: pointer;
    z-index: 1000;
  `;
  document.body.appendChild(modeBtn);

  // Load previous preference
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    modeBtn.textContent = "☀️ Light Mode";
  }

  modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const darkMode = document.body.classList.contains("dark");
    modeBtn.textContent = darkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  });

  /* ===== 8. Simple Form Validation (for contact.html) ===== */
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector('input[type="text"]');
      const email = form.querySelector('input[type="email"]');
      const message = form.querySelector("textarea");
      let valid = true;

      if (!name.value.trim()) {
        alert("Please enter your name.");
        valid = false;
      } else if (!email.value.includes("@")) {
        alert("Please enter a valid email address.");
        valid = false;
      } else if (!message.value.trim()) {
        alert("Please enter your message.");
        valid = false;
      }

      if (valid) {
        alert("✅ Message sent successfully (simulation).");
        form.reset();
      }
    });
  }
});
