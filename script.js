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

// The projects on the Our Work page. To add one, copy a block below and change:
//   id = short name used in links (work.html#kitchen), label = heading, summary = what was done
//   pairs = before and after photos, each one as [file under images/, short description]
//   video = optional, the name of a video in Videos/ (needs a .mp4 and a .jpg preview image)
//   finished = optional extra photos of the finished rooms, written the same way as the pairs
const PROJECTS = [
  {
    id: "kitchen",
    label: "Kitchen Remodel",
    facts: "DeKalb · 6 weeks",
    story: "The wrong cabinet showed up, and the microwave and oven sat too high. We reworked the cabinet to bring them down lower than standard.",
    summary: "New cabinets, countertops, tile backsplash, flooring and lighting, with a full storage wall and open shelves where a hutch used to stand.",
    pairs: [
      {
        before: ["before-after/brooks-kitchen/before1.jpg", "Dark kitchen with old wood cabinets and a white refrigerator"],
        after: ["before-after/brooks-kitchen/after1.jpg", "Bright kitchen with white upper cabinets, wood lower cabinets and white counters"],
      },
      {
        before: ["before-after/brooks-kitchen/before2.jpg", "Wooden hutch and wine rack against a plain wall"],
        after: ["before-after/brooks-kitchen/after2.jpg", "Built-in cabinets, white counters and open shelves where the hutch stood"],
      },
      {
        before: ["before-after/brooks-kitchen/before4.jpg", "Old cooktop and microwave under dark cabinets"],
        after: ["before-after/brooks-kitchen/after4.jpg", "Gas cooktop with a steel range hood and tile backsplash between white cabinets"],
      },
      {
        before: ["before-after/brooks-kitchen/before6.jpg", "White refrigerator covered in photos beside dark cabinets and old ovens"],
        after: ["before-after/brooks-kitchen/after6.jpg", "Stainless refrigerator and double wall ovens set into white cabinets"],
      },
    ],
    video: "brooks-kitchen",
    finished: [
      ["best-shots/brooks-kitchen/shot-1.jpg", "Kitchen with tall white cabinets, white counters and open wood shelves"],
    ],
  },
  {
    id: "bathroom",
    label: "Bathroom Remodel",
    facts: "Chicago · 3 weeks",
    story: "The storage wall came out taller than expected. I used AI to rework the layout so the cabinet and niches fit the space.",
    summary: "The corner tub and framed shower came out. In went a walk-in tile shower, a floating vanity, built-in storage and new flooring.",
    pairs: [
      {
        before: ["before-after/brooks-bathroom/before2-plan.jpg", "Old wood vanity under a wide mirror, with a printed design taped to the wall"],
        after: ["best-shots/condo-remodel/shot-10.jpg", "Bathroom with a round mirror, brass lights and white tile"],
        note: "See the picture taped to the wall? That's my mock-up, so everyone knew what we were building.",
      },
      {
        before: ["before-after/brooks-bathroom/before4.jpeg", "Corner tub beside a framed glass shower"],
        after: ["best-shots/condo-remodel/shot-8.jpg", "Bathroom with a glass shower and built-in white cabinets"],
      },
      {
        before: ["before-after/brooks-bathroom/before7.jpeg", "Corner tub, framed shower and beige floor tile"],
        after: ["best-shots/condo-remodel/shot-9.jpg", "Bathroom with a floating wood vanity, round mirror and glass shower"],
      },
    ],
  },
  {
    id: "basement",
    label: "Basement Remodel",
    facts: "DeKalb · 5 days",
    story: "The trim lines weren't clean enough for me, so the baseboards came off.",
    summary: "Dark wood paneling gave way to bright walls, deep green trim and a wall of storage, turning a catch-all space into a bedroom, office and sitting area.",
    pairs: [
      {
        before: ["before-after/brooks-basement/before1.jpg", "Clothes racks, a bed and an office chair against dark wood paneling"],
        after: ["before-after/brooks-basement/after1.jpg", "Wall of white storage cabinets behind a bed and dark rug"],
      },
      {
        before: ["before-after/brooks-basement/before5.jpg", "Basement with dark wood paneling, a desk, exercise bench and toys"],
        after: ["before-after/brooks-basement/after5.jpg", "Bright sitting area with a round table, four chairs and a green fireplace"],
      },
      {
        before: ["before-after/brooks-basement/before4.jpg", "Plain wood-paneled wall and door"],
        after: ["before-after/brooks-basement/after4.jpg", "White walls with framed art, green doors and green trim"],
      },
      {
        before: ["before-after/brooks-basement/before3.jpg", "Exercise bench and heater against dark paneling"],
        after: ["before-after/brooks-basement/after3.jpg", "Home office desk and round table under a small window"],
      },
      {
        before: ["before-after/brooks-basement/before7.jpg", "Bed against dark wood paneling with a bookcase and desk"],
        after: ["before-after/brooks-basement/after7.jpg", "Bed against a white wall with a painted yellow and green design"],
      },
    ],
  },
  {
    id: "condo",
    label: "Condo Remodel",
    facts: "Chicago",
    story: "I lived here first. It started with one bedroom full of junk that I turned into an office. People loved it, so I kept going. Now it's an Airbnb, and guests seem to like it as much as I did.",
    summary: "Bold accent walls, a home office and two bedrooms, each with its own colors and character.",
    link: ["See the listing and guest reviews", "https://www.airbnb.com/rooms/1629308027871916983"],
    finished: [
      ["best-shots/condo-remodel/shot-1.jpg", "Living room with a gray sectional, a striped accent wall and tall windows"],
      ["best-shots/condo-remodel/shot-2.jpg", "Dining nook with a round table and cloud-shaped mirror on a striped wall"],
      ["best-shots/condo-remodel/shot-3.jpg", "Home office with an orange sofa against a blue-gray wall"],
      ["best-shots/condo-remodel/shot-4.jpg", "Home office with a desk and geometric wall panels"],
      ["best-shots/condo-remodel/shot-5.jpg", "Bedroom with a navy headboard and a floral accent wall"],
      ["best-shots/condo-remodel/shot-6.jpg", "Blue-gray bedroom with a pink blanket and a wavy floor mirror"],
      ["best-shots/condo-remodel/shot-7.jpg", "Blue-gray bedroom with a peach geometric wall design"],
    ],
  },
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

function createVideo(file, label) {
  const video = document.createElement("video");
  video.src = `Videos/${file}.mp4`;
  video.poster = `Videos/${file}.jpg`;
  video.controls = true;
  video.playsInline = true;
  video.preload = "none";
  video.setAttribute("aria-label", `${label} video`);
  return video;
}

function createPair(pair, label) {
  const element = document.createElement("div");
  element.className = "gallery-pair";
  ["before", "after"].forEach((side) => {
    const title = side === "before" ? "Before" : "After";
    const [file, description] = pair[side];
    const figure = document.createElement("figure");
    const caption = document.createElement("figcaption");
    caption.textContent = title;
    figure.append(createPhoto(`images/${file}`, `${title}: ${description}`, `${label}: ${title}`), caption);
    element.appendChild(figure);
  });
  if (pair.note) {
    const note = document.createElement("p");
    note.className = "pair-note";
    note.textContent = pair.note;
    element.appendChild(note);
  }
  return element;
}

function renderProjects() {
  const container = document.getElementById("projects");
  const links = document.getElementById("project-links");
  if (!container || !links) return;

  PROJECTS.forEach(({ id, label, facts, summary, story, link: outside, pairs = [], video, finished = [] }) => {
    const link = document.createElement("a");
    link.href = `#${id}`;
    link.textContent = label;
    links.appendChild(link);

    const section = document.createElement("section");
    section.id = id;
    section.className = "project";
    const more = outside ? ` <a href="${outside[1]}" target="_blank" rel="noopener">${outside[0]} &rarr;</a>` : "";
    section.innerHTML = `<h2>${label}</h2><p class="project-facts">${facts}</p><p class="project-summary">${summary}</p><p class="project-story">${story}${more}</p>`;

    if (pairs.length) {
      const grid = document.createElement("div");
      grid.className = "gallery-grid";
      pairs.forEach((pair) => grid.appendChild(createPair(pair, label)));
      section.appendChild(grid);
    }

    const extras = finished.map(([file, description]) => createPhoto(`images/${file}`, description, label));
    if (video) extras.unshift(createVideo(video, label));
    if (extras.length) {
      if (pairs.length) {
        const heading = document.createElement("h3");
        heading.textContent = "The finished space";
        section.appendChild(heading);
      }
      const grid = document.createElement("div");
      grid.className = extras.length === 2 ? "finished-grid two" : "finished-grid";
      grid.append(...extras);
      section.appendChild(grid);
    }

    container.appendChild(section);
  });

  // The sections are added after the page loads, so jump to the one in the link now.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

renderProjects();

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
    const container = photo.closest(".project");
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

// Estimate form: Formspree receives the request and emails it to Henry.
const estimateForm = document.getElementById("estimate-form");

if (estimateForm) {
  const { phone, email } = estimateForm.elements;
  const submitButton = estimateForm.querySelector("button");
  const errorMessage = document.getElementById("form-error");
  const thanks = document.getElementById("form-thanks");

  // Ask for a phone number or an email, but not both.
  const checkContact = () => {
    const missing = !phone.value.trim() && !email.value.trim();
    phone.setCustomValidity(missing ? "Please add a phone number or an email so I can reach you." : "");
  };
  phone.addEventListener("input", checkContact);
  email.addEventListener("input", checkContact);
  submitButton.addEventListener("click", checkContact);

  estimateForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    checkContact();
    if (!estimateForm.reportValidity()) return;

    errorMessage.hidden = true;
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    // Leave out blank fields, so a blank email isn't turned away as a bad one.
    const request = new FormData(estimateForm);
    [...request].forEach(([name, value]) => {
      if (!value.trim()) request.delete(name);
    });

    try {
      const response = await fetch(estimateForm.action, {
        method: "POST",
        body: request,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      estimateForm.hidden = true;
      thanks.hidden = false;
      thanks.focus();
    } catch (error) {
      console.error(error);
      errorMessage.hidden = false;
      submitButton.disabled = false;
      submitButton.textContent = "Send Request";
    }
  });
}
