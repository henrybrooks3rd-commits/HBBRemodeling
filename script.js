const ESTIMATE_EMAIL = "henrybrooks3rd@gmail.com";

const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Keep the copyright year in the footer current.
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Add a new project here to have it show up in the gallery automatically:
// folder = folder name under images/before-after/, label = heading, summary = what was done,
// pairs = which before{n}/after{n} photos to show, in order (leave a number out to hide that pair).
const GALLERY_PROJECTS = [
  {
    folder: "brooks-kitchen",
    label: "Kitchen Remodel",
    summary: "New cabinets, countertops, tile backsplash, flooring and lighting, with a full storage wall and open shelves where a hutch used to stand.",
    pairs: [1, 2, 4, 6, 3, 8, 7, 5],
    ext: "jpg",
  },
  {
    folder: "brooks-basement",
    label: "Basement Remodel",
    summary: "Dark wood paneling gave way to bright walls, deep green trim and a wall of storage, turning a catch-all space into a bedroom, office and sitting area.",
    pairs: [5, 1, 7, 6, 3, 4, 2],
    ext: "jpg",
  },
  {
    folder: "brooks-bathroom",
    label: "Bathroom Remodel",
    summary: "The corner tub and framed shower came out. In went a walk-in tile shower, a floating vanity, built-in storage and new flooring.",
    pairs: [2, 4, 6, 3, 7, 5, 1],
    ext: "jpeg",
  },
];

// Add a new project here (folder name under images/best-shots/, display label, and
// how many shot{n} photos it has) to have it show up in the best shots gallery.
const BEST_SHOTS_PROJECTS = [
  { folder: "condo-remodel", label: "Condo Remodel", shotCount: 10, ext: "jpg" },
  { folder: "brooks-kitchen", label: "Kitchen Remodel", shotCount: 1, ext: "jpg" },
];

// Add a new video here (file name under Videos/, without the extension, and display label)
// to have it show up on the videos page. Each needs a {file}.mp4 and a {file}.jpg preview image.
const VIDEOS = [
  { file: "brooks-kitchen", label: "Kitchen Remodel" },
];

function renderGallery() {
  const container = document.getElementById("gallery-projects");
  const links = document.getElementById("project-links");
  if (!container || !links) return;

  GALLERY_PROJECTS.forEach((project) => {
    const link = document.createElement("a");
    link.href = `#${project.folder}`;
    link.textContent = project.label;
    links.appendChild(link);

    const section = document.createElement("section");
    section.id = project.folder;
    section.className = "gallery-project";
    section.innerHTML = `
      <h2>${project.label}</h2>
      <p class="project-summary">${project.summary}</p>
      <div class="gallery-grid"></div>
    `;
    container.appendChild(section);
    const grid = section.querySelector(".gallery-grid");

    project.pairs.forEach((n) => {
      const path = `images/before-after/${project.folder}`;
      const pair = document.createElement("div");
      pair.className = "gallery-pair";
      pair.innerHTML = `
        <figure>
          <img src="${path}/before${n}.${project.ext}" alt="${project.label} - before ${n}" data-caption="${project.label}: Before" class="zoomable" loading="lazy">
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <img src="${path}/after${n}.${project.ext}" alt="${project.label} - after ${n}" data-caption="${project.label}: After" class="zoomable" loading="lazy">
          <figcaption>After</figcaption>
        </figure>
      `;
      grid.appendChild(pair);
    });
  });
}

function renderBestShots() {
  const grid = document.getElementById("best-shots-grid");
  if (!grid) return;

  BEST_SHOTS_PROJECTS.forEach((project) => {
    for (let i = 1; i <= project.shotCount; i++) {
      const img = document.createElement("img");
      img.src = `images/best-shots/${project.folder}/shot-${i}.${project.ext}`;
      img.alt = `${project.label} - photo ${i}`;
      img.dataset.caption = project.label;
      img.className = "zoomable best-shot";
      img.loading = "lazy";
      grid.appendChild(img);
    }
  });
}

function renderVideos() {
  const grid = document.getElementById("videos-grid");
  if (!grid) return;

  VIDEOS.forEach((video) => {
    const card = document.createElement("div");
    card.className = "video-card";
    card.innerHTML = `
      <video src="Videos/${video.file}.mp4" poster="Videos/${video.file}.jpg" aria-label="${video.label} video" controls playsinline preload="none"></video>
      <h2>${video.label}</h2>
    `;
    grid.appendChild(card);
  });
}

renderGallery();
renderBestShots();
renderVideos();

const lightbox = document.getElementById("lightbox");

if (lightbox) {
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let galleryImages = [];
  let currentIndex = 0;

  const showImage = (index) => {
    currentIndex = (index + galleryImages.length) % galleryImages.length;
    const img = galleryImages[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.dataset.caption;
  };

  const openLightbox = (container, index) => {
    galleryImages = Array.from(container.querySelectorAll(".zoomable"));
    showImage(index);
    lightbox.classList.add("open");
  };

  const closeLightbox = () => lightbox.classList.remove("open");

  document.addEventListener("click", (event) => {
    if (!event.target.classList.contains("zoomable")) return;
    const container = event.target.closest(".gallery-grid, #best-shots-grid");
    if (!container) return;
    const images = Array.from(container.querySelectorAll(".zoomable"));
    openLightbox(container, images.indexOf(event.target));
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
}

const estimateForm = document.getElementById("estimate-form");

if (estimateForm) {
  estimateForm.addEventListener("submit", function (event) {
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
    document.getElementById("form-note").hidden = false;
  });
}
