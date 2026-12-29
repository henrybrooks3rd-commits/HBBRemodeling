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

// Before & After projects. To add one, copy a block below and change:
// folder = folder name under images/before-after/, label = heading, summary = what was done,
// pairs = which before{n}/after{n} photos to show, in order, with a short description of each
// (put // in front of a line to hide that pair).
const GALLERY_PROJECTS = [
  {
    folder: "brooks-kitchen",
    label: "Kitchen Remodel",
    summary: "New cabinets, countertops, tile backsplash, flooring and lighting, with a full storage wall and open shelves where a hutch used to stand.",
    ext: "jpg",
    pairs: [
      { n: 1, before: "Dark kitchen with old wood cabinets and a white refrigerator", after: "Bright kitchen with white upper cabinets, wood lower cabinets and white counters" },
      { n: 2, before: "Wooden hutch and wine rack against a plain wall", after: "Built-in cabinets, white counters and open shelves where the hutch stood" },
      { n: 4, before: "Old cooktop and microwave under dark cabinets", after: "Gas cooktop with a steel range hood and tile backsplash between white cabinets" },
      { n: 6, before: "White refrigerator covered in photos beside dark cabinets and old ovens", after: "Stainless refrigerator and double wall ovens set into white cabinets" },
      { n: 3, before: "Wooden hutch beside dark doors and old wall ovens", after: "Tall white storage cabinets, white counters and open wood shelves" },
      { n: 8, before: "Pots crowded into a cabinet under the cooktop", after: "Deep drawer for pots under the new cooktop" },
      { n: 7, before: "Old square floor tile with dark grout lines", after: "New cream floor tile with small dark accents" },
      { n: 5, before: "Dark wood doors in the corner of the kitchen", after: "New oak doors beside the stainless refrigerator" },
    ],
  },
  {
    folder: "brooks-basement",
    label: "Basement Remodel",
    summary: "Dark wood paneling gave way to bright walls, deep green trim and a wall of storage, turning a catch-all space into a bedroom, office and sitting area.",
    ext: "jpg",
    pairs: [
      { n: 5, before: "Basement with dark wood paneling, a desk, exercise bench and toys", after: "Bright sitting area with a round table, four chairs and a green fireplace" },
      { n: 1, before: "Dark paneled basement with a clothes rack and a bed", after: "Wall of white storage cabinets behind a bed and dark rug" },
      { n: 7, before: "Bed against dark wood paneling", after: "Bed against a white wall with a painted yellow and green design" },
      { n: 6, before: "Paneled basement corner filled with storage bins and toys", after: "Round table and chairs in front of the green fireplace" },
      { n: 3, before: "Exercise bench and heater against dark paneling", after: "Home office desk and round table under a small window" },
      { n: 4, before: "Plain wood-paneled wall and door", after: "White walls with framed art, green doors and green trim" },
      { n: 2, before: "Clothes rack against dark wood paneling", after: "Light wood cabinets against white walls with green trim" },
    ],
  },
  {
    folder: "brooks-bathroom",
    label: "Bathroom Remodel",
    summary: "The corner tub and framed shower came out. In went a walk-in tile shower, a floating vanity, built-in storage and new flooring.",
    ext: "jpeg",
    pairs: [
      { n: 2, before: "Old vanity, wide mirror and beige tile floor", after: "Floating vanity with a vessel sink, round mirror and brass lights" },
      { n: 4, before: "Corner tub beside a framed glass shower", after: "Walk-in white tile shower beside built-in cabinets" },
      { n: 6, before: "Corner tub surrounded by beige tile", after: "White tile shower with a dark green stripe and two built-in shelves" },
      { n: 3, before: "Old wood vanity under a wide mirror", after: "Floating wood vanity under a round mirror with brass lights" },
      { n: 7, before: "Corner tub, framed shower and beige floor tile", after: "Green tile shower floor, wood-look flooring and built-in cabinets" },
      { n: 5, before: "Beige floor tile laid on the diagonal", after: "Wood-look flooring under the floating vanity" },
      { n: 1, before: "Old toilet beside the vanity", after: "New toilet against white wainscoting" },
    ],
  },
];

// Best Shots. folder = folder name under images/best-shots/, shots = one description per photo,
// in order: the first line describes shot-1, the second shot-2, and so on.
const BEST_SHOTS_PROJECTS = [
  {
    folder: "condo-remodel",
    label: "Condo Remodel",
    ext: "jpg",
    shots: [
      "Living room with a gray sectional, a striped accent wall and tall windows",
      "Dining nook with a round table and cloud-shaped mirror on a striped wall",
      "Home office with an orange sofa against a blue-gray wall",
      "Home office with a desk and geometric wall panels",
      "Bedroom with a navy headboard and a floral accent wall",
      "Blue-gray bedroom with a pink blanket and a wavy floor mirror",
      "Blue-gray bedroom with a peach geometric wall design",
      "Bathroom with a glass shower and built-in white cabinets",
      "Bathroom with a floating wood vanity, round mirror and glass shower",
      "Bathroom with a round mirror, brass lights and white tile",
    ],
  },
  {
    folder: "brooks-kitchen",
    label: "Kitchen Remodel",
    ext: "jpg",
    shots: ["Kitchen with tall white cabinets, white counters and open wood shelves"],
  },
];

// Add a new video here (file name under Videos/, without the extension, and display label)
// to have it show up on the videos page. Each needs a {file}.mp4 and a {file}.jpg preview image.
const VIDEOS = [
  { file: "brooks-kitchen", label: "Kitchen Remodel" },
];

// Builds one clickable photo. Pages show the small copy from images/thumbs/ so they load fast, and the
// viewer opens the full photo. If a photo has no small copy yet, the full one is used instead.
function createPhoto(path, alt, caption) {
  const img = document.createElement("img");
  img.src = path.replace("images/", "images/thumbs/").replace(/\.\w+$/, ".jpg");
  img.addEventListener("error", () => (img.src = path), { once: true });
  img.alt = alt;
  img.dataset.full = path;
  img.dataset.caption = caption;
  img.className = "zoomable";
  img.loading = "lazy";
  img.tabIndex = 0;
  img.setAttribute("role", "button");
  return img;
}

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

    project.pairs.forEach((photos) => {
      const pair = document.createElement("div");
      pair.className = "gallery-pair";
      ["before", "after"].forEach((side) => {
        const title = side === "before" ? "Before" : "After";
        const path = `images/before-after/${project.folder}/${side}${photos.n}.${project.ext}`;
        const figure = document.createElement("figure");
        const caption = document.createElement("figcaption");
        caption.textContent = title;
        figure.append(createPhoto(path, `${title}: ${photos[side]}`, `${project.label}: ${title}`), caption);
        pair.appendChild(figure);
      });
      grid.appendChild(pair);
    });
  });
}

function renderBestShots() {
  const grid = document.getElementById("best-shots-grid");
  if (!grid) return;

  BEST_SHOTS_PROJECTS.forEach((project) => {
    project.shots.forEach((description, i) => {
      const path = `images/best-shots/${project.folder}/shot-${i + 1}.${project.ext}`;
      grid.appendChild(createPhoto(path, description, project.label));
    });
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
  let openedFrom = null;

  const showImage = (index) => {
    currentIndex = (index + galleryImages.length) % galleryImages.length;
    const img = galleryImages[currentIndex];
    lightboxImg.src = img.dataset.full;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.dataset.caption;
  };

  const openLightbox = (container, index) => {
    galleryImages = Array.from(container.querySelectorAll(".zoomable"));
    openedFrom = galleryImages[index];
    showImage(index);
    lightbox.classList.add("open");
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    if (openedFrom) openedFrom.focus({ preventScroll: true });
  };

  const openFrom = (photo) => {
    const container = photo.closest(".gallery-grid, #best-shots-grid");
    if (!container) return;
    const images = Array.from(container.querySelectorAll(".zoomable"));
    openLightbox(container, images.indexOf(photo));
  };

  document.addEventListener("click", (event) => {
    if (event.target.classList.contains("zoomable")) openFrom(event.target);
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
    if (!lightbox.classList.contains("open")) {
      if ((event.key === "Enter" || event.key === " ") && event.target.classList.contains("zoomable")) {
        event.preventDefault();
        openFrom(event.target);
      }
      return;
    }
    if (event.key === "Tab") {
      // Keep Tab inside the viewer while it's open.
      const buttons = [lightboxClose, lightboxPrev, lightboxNext];
      const step = event.shiftKey ? -1 : 1;
      event.preventDefault();
      buttons[(buttons.indexOf(document.activeElement) + step + 3) % 3].focus();
    }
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
