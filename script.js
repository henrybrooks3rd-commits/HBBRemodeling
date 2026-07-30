const ESTIMATE_EMAIL = "henrybrooks3rd@gmail.com";

// Add a new project here (folder name under images/, display label, and how many
// before{n}/after{n} pairs it has) to have it show up in the gallery automatically.
const GALLERY_PROJECTS = [
  { folder: "brooks-bathroom", label: "Brooks Bathroom", pairCount: 7, ext: "jpeg" },
];

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  GALLERY_PROJECTS.forEach((project) => {
    for (let i = 1; i <= project.pairCount; i++) {
      const pair = document.createElement("div");
      pair.className = "gallery-pair";
      pair.innerHTML = `
        <img src="images/${project.folder}/before${i}.${project.ext}" alt="${project.label} - before ${i}" class="zoomable">
        <img src="images/${project.folder}/after${i}.${project.ext}" alt="${project.label} - after ${i}" class="zoomable">
        <div class="gallery-labels">
          <span>Before</span>
          <span>After</span>
        </div>
      `;
      grid.appendChild(pair);
    }
  });
}

renderGallery();

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

let galleryImages = [];
let currentIndex = 0;

function showImage(index) {
  currentIndex = (index + galleryImages.length) % galleryImages.length;
  const img = galleryImages[currentIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
}

function openLightbox(index) {
  galleryImages = Array.from(document.querySelectorAll("#gallery-grid .zoomable"));
  showImage(index);
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

document.getElementById("gallery-grid").addEventListener("click", (event) => {
  if (!event.target.classList.contains("zoomable")) return;
  const images = Array.from(document.querySelectorAll("#gallery-grid .zoomable"));
  openLightbox(images.indexOf(event.target));
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

lightboxPrev.addEventListener("click", (event) => {
  event.stopPropagation();
  showImage(currentIndex - 1);
});

lightboxNext.addEventListener("click", (event) => {
  event.stopPropagation();
  showImage(currentIndex + 1);
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(currentIndex - 1);
  if (event.key === "ArrowRight") showImage(currentIndex + 1);
});

document.getElementById("estimate-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const details = document.getElementById("details").value.trim();

  const subject = `Estimate Request from ${name}`;
  const body = `Name: ${name}\nPhone: ${phone}\n\nProject Details:\n${details}`;

  const mailtoUrl =
    `mailto:${ESTIMATE_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
});
