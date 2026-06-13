const rentBtn = document.getElementById("rentBtn");
const buyBtn = document.getElementById("buyBtn");

rentBtn.addEventListener("click", () => {
  rentBtn.classList.add("active");
  buyBtn.classList.remove("active");
});

buyBtn.addEventListener("click", () => {
  buyBtn.classList.add("active");
  rentBtn.classList.remove("active");
});

// testimonial

const testimonials = [
  {
    name: "Sharry Maan",
    city: "Mumbai",
    image: "./images/1.jpg",
    review:
      "Found my dream apartment within a week. The process was smooth and transparent.",
  },

  {
    name: "Amrinder Gill",
    city: "Chandigarh",
    image: "./images/1.jpg",
    review:
      "Excellent platform. Property search was easy and I got genuine listings.",
  },

  {
    name: "Diljit Dosanjh",
    city: "Ludhiana",
    image: "./images/1.jpg",
    review:
      "Very professional experience. I found exactly what I was looking for.",
  },

  {
    name: "Manvinder Gill",
    city: "Mohali",
    image: "./images/1.jpg",
    review: "Loved the clean interface and fast response from property owners.",
  },

  {
    name: "Jazzy B",
    city: "Jalandhar",
    image: "./images/1.jpg",
    review:
      "Highly recommended. Saved a lot of time while searching properties.",
  },

  {
    name: "Aman Singh",
    city: "Delhi",
    image: "./images/1.jpg",
    review: "Great service and authentic listings. Will definitely use again.",
  },
];

const container = document.getElementById("testimonialContainer");

let currentIndex = 0;

function renderTestimonials() {
  container.innerHTML = "";

  const visible = testimonials.slice(currentIndex, currentIndex + 3);

  visible.forEach((item) => {
    container.innerHTML += `
      <div class="testimonial-card">

        <img src="${item.image}" alt="${item.name}">

        <h4>${item.name}</h4>

        <span>${item.city}</span>

        <p>"${item.review}"</p>

      </div>
    `;
  });
}

document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentIndex + 3 < testimonials.length) {
    currentIndex += 3;
    renderTestimonials();
  }
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentIndex - 3 >= 0) {
    currentIndex -= 3;
    renderTestimonials();
  }
});

renderTestimonials();
