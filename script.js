
/* =========================================
   SHUBHANSHU MISHRA — CINEMATIC PORTFOLIO
   JavaScript Interactions & Animations
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // 1. LOADER ANIMATION
  const loader = document.querySelector(".loader");
  const loaderNumber = document.querySelector(".loader-number");

  let progress = 0;

  if (loader) {
    const loading = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 3;

      if (progress >= 100) {
        progress = 100;
        clearInterval(loading);

        setTimeout(() => {
          loader.classList.add("loaded");
          document.body.classList.add("page-loaded");
        }, 400);
      }

      if (loaderNumber) {
        loaderNumber.textContent = progress + "%";
      }
    }, 80);
  }

  // 2. MOBILE NAVIGATION
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      navigation.classList.toggle("active");
      menuButton.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuButton.classList.remove("active");
      });
    });
  }

  // 3. SCROLL PROGRESS BAR
  const progressBar = document.querySelector(".scroll-progress");

  function updateProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage =
      scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = percentage + "%";
    }
  }

  window.addEventListener("scroll", updateProgress);
  updateProgress();

  // 4. SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // 5. CUSTOM CURSOR (DESKTOP ONLY)
  const cursor = document.querySelector(".cursor");
  const cursorFollower = document.querySelector(".cursor-follower");

  if (
    cursor &&
    cursorFollower &&
    window.matchMedia("(pointer: fine)").matches
  ) {
    document.addEventListener("mousemove", event => {
      cursor.style.left = event.clientX + "px";
      cursor.style.top = event.clientY + "px";

      cursorFollower.style.left = event.clientX + "px";
      cursorFollower.style.top = event.clientY + "px";
    });

    document.querySelectorAll("a, button").forEach(element => {
      element.addEventListener("mouseenter", () => {
        cursor.classList.add("cursor-hover");
        cursorFollower.classList.add("cursor-hover");
      });

      element.addEventListener("mouseleave", () => {
        cursor.classList.remove("cursor-hover");
        cursorFollower.classList.remove("cursor-hover");
      });
    });
  }

  // 6. CURRENT YEAR
  const yearElement = document.querySelector(".current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 7. ACTIVE NAVIGATION LINK
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(link => {
              link.classList.remove("active");

              if (
                link.getAttribute("href") ===
                "#" + entry.target.id
              ) {
                link.classList.add("active");
              }
            });
          }
        });
      },
      {
        threshold: 0.35
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }

  // 8. SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", event => {
      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

});
