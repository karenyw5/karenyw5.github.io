const challengeMaps = [
  { day: 1, theme: "Points", 
    caption: "Building on tide gauge data from my NOAA Lapenta internship this summer, I wanted to explore something I didn't get the chance to dive into too deeply during my research: the spatial patterns of climate drivers influencing extreme coastal water levels across the U.S.!" },
  { day: 2, theme: "Lines", 
    caption: "My marathon route, elevation, and pace using data from my personal Strava." },
  { day: 3, theme: "Polygons", 
    caption: "A different take on a flood risk and social vulnerability bivariate map I created during my NASA DEVELOP term summer 2025. " },
  { day: 4, theme: "Clusters", 
    caption: "A map of the Kirtland's warbler I created for the GISCI Map Contest in spring 2026, featuring my own drawing! Final layout assembled in Procreate." },
  { day: 5, theme: "Senses: Sight", filenameTheme: "sight", 
    caption: "My bird sightings in New Jersey, with a few of my favorite photos!" },
  { day: 6, theme: "Vintage", 
    caption: "Vintage-inspired map of Great Lakes shipwrecks. For the basemap, I followed a tutorial by John Nelson." },
  { day: 7, theme: "10 minute map", ext: "jpg", 
    caption: "How far you can walk in 10 minutes from the Dana Building, home to University of Michigan SEAS!" },
  { day: 8, theme: "Utopia", ext: "jpg", 
    caption: "Historic range of the passenger pigeon. For this map, I followed a tutorial by Zach Sherman (workflow by Denis Artur)." },
  { day: 9, theme: "Urban-rural", 
    caption: "Urban expansion and cropland loss in Anqing Prefecture, China. Map inspired by Shira Ellenson." },
  { day: 10, theme: "Prompting only", ext: "jpg", 
    caption: "Share of AI jobs among all job postings across 13 European countries." },
  { day: 11, theme: "Senses: Sound", ext: "jpg", filenameTheme: "sound", 
    caption: "Transportation noise in three major U.S. cities." },
  { day: 12, theme: "Power", ext: "jpg", 
    caption: "Inspired by a poster created by students in UMich's EAS 562 Environmental Policy class highlighting key races in the 2026 midterm elections. I recreated their map and added a second panel showing the election results." },
  { day: 13, theme: "Interactions", ext: "gif", 
    caption: "This GIF map builds on a project from a Great Lakes ecology class I'm currently taking, showing the relationship between declining ice cover and lake whitefish reproduction in Lake Michigan." },
  { day: 14, theme: "Borgesian map", filenameTheme: "borgesian", 
    caption: "3D model created from UAV imagery collected during my Field Remote Sensing class. There's something especially cool about creating a 3D representation of a place I was standing in while the drone was collecting the imagery!" },
  { day: 15, theme: "Inside out", ext: "jpg", 
    caption: "False-color Sentinel-2 imagery of Vulcan Point, one of the most iconic recursive islands." },
  { day: 16, theme: "Collaborative map", ext: "jpg", filenameTheme: "collaboration", 
    caption: "A screenshot of a participatory GIS app I'm developing in collaboration with my teammates for my master's capstone project with The Nature Conservancy, designed to help local communities in Indonesia map the benefits they receive from seagrass ecosystems. Still a work in progress!" },
  { day: 17, theme: "Light & Dark", ext: "jpg", filenameTheme: "light_dark", 
    caption: "Sentinel-2 imagery with hillshade layered over to accentuate terrain and shadows." },
  { day: 18, theme: "NULL", ext: "jpg", filenameTheme: "null",
    caption: "A map inspired by and using data from the IOM Missing Migrants Project, which documents migrant deaths and disappearances along migration routes worldwide. I highly recommend exploring their work!" },
  { day: 19, theme: "Senses: Smell", ext: "jpg", filenameTheme: "smell",
    caption: "The distribution of perfume stores across Manhattan, using OpenStreetMap data." },
  { day: 20, theme: "Hexagons", ext: "jpg",
    caption: "My first attempt at a hexagonal cartogram! I used zonal statistics to calculate mean species richness within each U.S. state using IUCN Red List data, then transferred the values onto a hexagonal grid." },
  { day: 21, theme: "OpenStreetMap", ext: "jpg", filenameTheme: "osm", 
    caption: "The change in OpenStreetMap coverage in Phalombe, Malawi, from 2016 to 2026. OSM is such a valuable source of geographic data, and I especially appreciate its role in humanitarian mapping efforts, such as helping map underserved and underrepresented areas where geographic data may otherwise be limited!" },
  { day: 22, theme: "Projections", ext: "jpg", 
    caption: "It was fun to see map projections get some mainstream attention this year, so I wanted to create an infographic comparing the Equal Earth and Mercator projections and clearing up common misconceptions about this change!" },
  { day: 23, theme: "Senses: Taste", filenameTheme: "taste", 
    caption: "A map of the Eight Great Cuisines of China and some of my favorite and most iconic dishes from each region." },
  { day: 24, theme: "Network", caption: "A flow map from Ann Arbor to friends' destinations after graduation." },
  { day: 26, theme: "Water", ext: "jpg", caption: "A REM (relative elevation model) of the Cooper River. I loosely followed a tutorial by Daniel Coe Carto to create this visualization." }
];

(() => {
  const gallery = document.getElementById("challenge-gallery");
  const dialog = document.getElementById("challenge-lightbox");

  if (!gallery || !dialog) return;

  const modalImage = document.getElementById("challenge-modal-image");
  const modalDay = document.getElementById("challenge-modal-day");
  const modalCaption = document.getElementById("challenge-modal-caption");
  const openImage = document.getElementById("challenge-open-image");
  const counter = document.getElementById("challenge-counter");
  const empty = document.getElementById("challenge-empty");

  const maps = [...challengeMaps].sort((a, b) => a.day - b.day);
  const availableMaps = [];

  let currentIndex = 0;
  let lastTrigger = null;

  // Construct image path from day and theme
  function source(map) {
    const themeSlug = (map.filenameTheme || map.theme)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");

    return map.file ||
      `../images/30daymapchallenge-2026/${map.day}_${themeSlug}.${map.ext || "png"}`;
  }

  // Display selected map in the lightbox
  function setMap(index) {
    currentIndex = (index + availableMaps.length) % availableMaps.length;

    const map = availableMaps[currentIndex];
    const full = map.fullFile || source(map);

    modalImage.src = full;
    modalImage.alt = `Day ${map.day} · ${map.theme} map`;

    modalDay.textContent =
      `Day ${String(map.day).padStart(2, "0")} · ${map.theme}`;

    modalCaption.textContent = map.caption || "";
    modalCaption.hidden = !map.caption;

    openImage.href = full;
    counter.textContent =
      `${currentIndex + 1} of ${availableMaps.length}`;
  }

  function openMap(map, button) {
    lastTrigger = button;
    setMap(availableMaps.indexOf(map));
    dialog.showModal();
  }

  // Create gallery cards
  for (const map of maps) {
    const card = document.createElement("figure");
    card.className = "challenge-map-card";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "challenge-map-button";
    button.setAttribute(
      "aria-label",
      `Enlarge Day ${map.day}: ${map.theme}`
    );

    const img = document.createElement("img");
    img.src = source(map);
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = `Day ${map.day} · ${map.theme} map`;

    img.addEventListener("load", () => {
      availableMaps.push(map);
      availableMaps.sort((a, b) => a.day - b.day);

      if (empty) empty.hidden = true;

      button.addEventListener("click", () => openMap(map, button));
    }, { once: true });

    img.addEventListener("error", () => {
      const placeholder = document.createElement("div");
      placeholder.className = "challenge-map-placeholder";
      placeholder.textContent = `Add your map: ${source(map)}`;

      button.disabled = true;
      button.replaceChildren(placeholder);
      card.classList.add("is-missing");
    }, { once: true });

    button.append(img);

    // Show only day and theme below each map
    const caption = document.createElement("figcaption");
    caption.className = "challenge-map-caption";

    const label = document.createElement("span");
    label.className = "challenge-map-day";

    label.textContent =
      `Day ${String(map.day).padStart(2, "0")} · ${map.theme}`;

    caption.append(label);
    card.append(button, caption);
    gallery.append(card);
  }

  // Lightbox controls
  document.getElementById("challenge-close")
    .addEventListener("click", () => dialog.close());

  document.getElementById("challenge-prev")
    .addEventListener("click", () => {
      if (availableMaps.length) setMap(currentIndex - 1);
    });

  document.getElementById("challenge-next")
    .addEventListener("click", () => {
      if (availableMaps.length) setMap(currentIndex + 1);
    });

  dialog.addEventListener("click", e => {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    lastTrigger?.focus();
  });

  // Keyboard navigation
  dialog.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" && availableMaps.length) {
      e.preventDefault();
      setMap(currentIndex - 1);
    }

    if (e.key === "ArrowRight" && availableMaps.length) {
      e.preventDefault();
      setMap(currentIndex + 1);
    }
  });
})();