// navbar links
const menuLinks = document.querySelectorAll(".nav-links a");

// page sections
const sections = document.querySelectorAll("[data-section]");

// home items
const homeItems = document.querySelector(".home-items");

// extra sections jisko hide/show karna hai
const sectionA = document.querySelector(".sectionA");
const sectionB = document.querySelector(".sectionB");

// -------- DEFAULT: show home --------
sections.forEach(s => s.style.display = "none");
document.querySelector('[data-section="Home"]').style.display = "block";


// -------- NAV CLICK FUNCTION --------
menuLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    let filter = link.getAttribute("data-filter");

    // hide all sections
    sections.forEach(sec => sec.style.display = "none");

    // show selected section
    const showSec = document.querySelector(`[data-section="${filter}"]`);
    if (showSec) showSec.style.display = "block";

    // show/hide home items
    if (filter === "Home") {
      homeItems.style.display = "block";

      // custom hide/show inside HOME
      sectionA.style.display = "none";   // HIDE
      sectionB.style.display = "block";  // SHOW

    } else if (filter === "About") {

      // custom hide/show inside ABOUT
      sectionA.style.display = "block";  // SHOW
      sectionB.style.display = "none";   // HIDE

      homeItems.style.display = "none";

    } else {
      // for any other page
      sectionA.style.display = "none";
      sectionB.style.display = "none";
      homeItems.style.display = "none";
    }

  });
});







const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById(".navLinks");
const dropdown = document.querySelector(".dropdown");
const dropBtn = document.querySelector(".drop-btn");

// Open / close mobile menu
hamburger.addEventListener("click", () => {
const navLinks = document.querySelector(".nav-links"); // matches class
  navLinks.classList.toggle("active");
});

// Open dropdown on mobile
dropBtn.addEventListener("click", (e) => {
  e.preventDefault(); 
  dropdown.classList.toggle("open");
});


// testomoniyal parts all code is here
  const testimonials = [
        {
            img: "WhatsApp Image 2025-11-13 at 14.26.02_8838b2ff.jpg",
            text: "The doctors were very supportive and friendly. Excellent service!",
            name: "Taslim Ansari",
            job: "Software Engineer"
        },
        {
            img: "https://plus.unsplash.com/premium_photo-1661508620175-3ae20da61cda?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnVzaW5lc3MlMjBtYW58ZW58MHx8MHx8fDA%3D",
            text: "Amazing care and quick treatment. Highly recommended.",
            name: "Priya Verma",
            job: "Teacher"
        },
        {
            img: "https://images.unsplash.com/photo-1541535881962-3bb380b08458?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnVzaW5lc3MlMjBtYW58ZW58MHx8MHx8fDA%3D",
            text: "Very clean environment and professional staff.",
            name: "Aman Khan",
            job: "Businessman"
        },
        {
            img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bnVyc2V8ZW58MHx8MHx8fDA%3D",
            text: "Affordable service with world-class facilities.",
            name: "Simran Kaur",
            job: "Nurse"
        }
    ];

    let index = 0;

    function updateTestimonial() {
        document.getElementById("profileImg").src = testimonials[index].img;
        document.getElementById("reviewText").textContent = testimonials[index].text;
        document.getElementById("patientName").textContent = testimonials[index].name;
        document.getElementById("patientJob").textContent = testimonials[index].job;

        // dots update
        document.querySelectorAll(".dot").forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
        });

        index = (index + 1) % testimonials.length; // loop
    }

    setInterval(updateTestimonial, 3000);
    updateTestimonial(); // initial load











    























