// WRITE YOUR JS CODE HERE
let dateInput = document.getElementById("apod-date-input");
let dateText = document.querySelector(".date-input-wrapper span");
let navLinks = document.querySelectorAll(".nav-link");
let sections = document.querySelectorAll(".app-section");
let API_KEY = "jDF1oNO6y04yxSj4z8BoF8ge2S4qNrupRfe5IiBJ";
let apodImage = document.getElementById("apod-image");
let apodDate = document.getElementById("apod-date");
let loadBtn = document.getElementById("load-date-btn");
let todayBtn = document.getElementById("today-apod-btn");
let apodLoading = document.getElementById("apod-loading");
let apodDetails = document.getElementById("apod-details");
let imageDetails = document.getElementById("image-details");
let sidebar = document.getElementById("sidebar");
let sidebarToggle = document.getElementById("sidebar-toggle");
let sidebarOverlay = document.getElementById("sidebar-overlay");
let featuredLaunch = document.getElementById("featured-launch");
let launchesGrid = document.getElementById("launches-grid");
let launchesCount = document.getElementById("launches-count");
let launchesCountMobile = document.getElementById("launches-count-mobile");
let orbitalCharacteristics = document.getElementById("orbital-characteristics");
let planetDetails = document.getElementById("planet-details");
let planetFacts = document.getElementById("planet-facts");
let discoveryInfo = document.getElementById("discovery-info");
let planetPro = document.getElementById("planet-pro");
let planetsGrid = document.getElementById("planets-grid");
let comparison = document.getElementById("planet-comparison-tbody");

let today = new Date();
let todayValue = today.toISOString().split("T")[0];
dateInput.value = todayValue;
function updateDateText(value) {
  if (!value) return "Invalid Date";
  let date = new Date(value);

  return (dateText.textContent = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }));
}
function updateDateTime(value) {
  return new Date(value).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}
updateDateText(todayValue);
dateInput.addEventListener("change", function () {
  updateDateText(this.value);
});
navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetSection = this.dataset.section;

    sections.forEach((section) => {
      section.classList.add("hidden");
    });

    document
      .querySelector(`[data-section="${targetSection}"].app-section`)
      .classList.remove("hidden");

    navLinks.forEach((item) => {
      item.classList.remove("bg-blue-500/10", "text-blue-400");
      item.classList.add("text-slate-300");
    });

    this.classList.add("bg-blue-500/10", "text-blue-400");
    this.classList.remove("text-slate-300");
  });
});

getTodayImage();
async function fetchApod(date = "") {
  try {
    apodLoading.classList.remove("hidden");
    apodImage.classList.add("hidden");

    let link = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

    if (date) {
      link += `&date=${date}`;
    }
    let response = await fetch(link);
    let data = await response.json();

    displayTodayImage(data);
  } catch (error) {
    console.log(error);
    apodLoading.classList.add("hidden");
  }
}
function getTodayImage() {
  fetchApod();
}
function getImageByDate(date) {
  fetchApod(date);
}
function displayTodayImage(data) {
  apodDate.textContent = `Astronomy Picture of the Day - ${updateDateText(data.date)}`;

  apodDetails.innerHTML = `<h3
                  id="apod-title"
                  class="text-lg md:text-2xl font-semibold mb-3 md:mb-4"
                >
                  ${data.title}
                </h3>
                <div
                  class="flex items-center space-x-4 mb-4 text-sm text-slate-400"
                >
                  <span id="apod-date-detail"
                    ><i class="far fa-calendar mr-2"></i> ${updateDateText(data.date)}   </span
                  >
                </div>
                <p
                  id="apod-explanation"
                  class="text-slate-300 leading-relaxed mb-4"
                >
                 ${data.explanation} 
                </p>
                <div
                  id="apod-copyright"
                  class="text-xs text-slate-400 italic mb-4"
                >
                 ${data.copyright || "NASA"}
                </div>`;
  imageDetails.innerHTML = `<div class="flex justify-between">
                    <span class="text-slate-400">Date</span>
                    <span id="apod-date-info" class="font-medium"
                      >${updateDateText(data.date)}</span
                    >
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Media Type</span>
                    <span id="apod-media-type" class="font-medium">${data.media_type}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Source</span>
                    <span class="font-medium">NASA APOD</span>
                  </div>`;

  if (data.media_type === "image") {
    apodImage.classList.add("hidden");

    apodImage.onload = () => {
      apodLoading.classList.add("hidden");
      apodImage.classList.remove("hidden");
    };

    apodImage.src = data.url;
    apodImage.alt = data.title;
  }
}
loadBtn.addEventListener("click", () => {
  getImageByDate(dateInput.value);
});
todayBtn.addEventListener("click", () => {
  getTodayImage();
});

async function getLaunches() {
  try {
    let response = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
    );

    let data = await response.json();
    displayFeaturedLaunch(data.results[0]);
    displayLaunches(data.results);
  } catch (error) {
    console.log(error);
  }
}
function displayFeaturedLaunch(launch) {
  featuredLaunch.innerHTML = `<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        ${launch.status?.name}
                      </span>
                    </div>
                    <h3
                      id="featured-title"
                      class="text-3xl font-bold mb-3 leading-tight"
                    >
                      ${launch.name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span id="featured-company">${launch.launch_service_provider?.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span id="featured-rocket">${launch.rocket?.configuration?.name}</span>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p id="featured-launch-date" class="font-semibold">
                          ${updateDateText(launch.net)}
                        </p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p id="featured-launch-time" class="font-semibold">
                          ${updateDateTime(launch.net)}
                        </p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p id="featured-location" class="font-semibold text-sm">
                         ${launch.pad?.location?.name}
                        </p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p id="featured-country" class="font-semibold">${launch.pad?.location?.country?.name}</p>
                      </div>
                    </div>
                    <p
                      id="featured-description"
                      class="text-slate-300 leading-relaxed mb-6"
                    >
                      ${launch.mission?.description || "No description available"}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                      <img
                        src="${launch.image?.image_url || "./assets/images/launch-placeholder.png"}"
                        onerror="this.onerror=null; this.src='./assets/images/launch-placeholder.png';"
                        class="w-full h-full object-cover"
                        alt="${launch.name}"
                      />
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`;
}
function displayLaunches(launches) {
  let box = "";

  for (let i = 0; i < launches.length; i++) {
    let launch = launches[i];
    box += `<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                <img  src="${launch.image?.image_url || "./assets/images/launch-placeholder.png"}"
                  onerror="this.onerror=null; this.src='./assets/images/launch-placeholder.png';" 
                  class="w-full h-full object-cover" alt="${launch.name}">
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${launch.status?.name}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${launch.name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launch.launch_service_provider?.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${updateDateText(launch.net)}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${updateDateTime(launch.net)} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launch.rocket?.configuration?.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${launch.pad?.location?.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>

`;
  }

  launchesGrid.innerHTML = box;
}
getLaunches();

let planets = [];
let imageMap = {
  mercure: "mercury",
  venus: "venus",
  terre: "earth",
  mars: "mars",
  jupiter: "jupiter",
  saturne: "saturn",
  uranus: "uranus",
  neptune: "neptune",
};
function formatDistance(num) {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(2) + "B km";
  }

  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M km";
  }

  return num.toLocaleString() + " km";
}
async function loadPlanets() {
  try {
    let response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    let data = await response.json();

    planets = data.bodies;

    displayPlanets();
    displayComparisonTable();
  } catch (error) {
    console.error(error);
  }
}
function displayPlanets() {
  let box = "";

  planets.forEach((planet) => {
    box += `
      <div
        class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
        data-planet-id="${planet.id}"
      >
        <div class="relative mb-3 h-24 flex items-center justify-center">
          <img
            class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
            src="./assets/images/${imageMap[planet.id]}.png"
            alt="${planet.englishName}"
          />
        </div>

        <h4 class="font-semibold text-center text-sm">
          ${planet.englishName}
        </h4>

        <p class="text-xs text-slate-400 text-center">
          ${formatDistance(planet.semimajorAxis)}
        </p>
      </div>
    `;
  });

  planetsGrid.innerHTML = box;
  addPlanetEvents();
  document.querySelector('[data-planet-id="terre"]').click();
}
function showPlanetDetails(planet) {
  planetDetails.innerHTML = `<div
                  class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6"
                >
                  <img
                    id="planet-detail-image"
                    class="w-full h-full object-contain"
                    src="${planet.image}"
                    alt="${planet.englishName}"
                  />
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-3 md:mb-4">
                    <h3
                      id="planet-detail-name"
                      class="text-2xl md:text-3xl font-space font-bold"
                    >
                     ${planet.englishName}
                    </h3>
                    <button
                      class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                    >
                      <i class="far fa-heart"></i>
                    </button>
                  </div>
                  <p
                    id="planet-detail-description"
                    class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base"
                  >
                    ${planet.description}
                  </p>
                </div>
`;

  planetPro.innerHTML = `<div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-ruler text-xs"></i>
                    <span class="text-xs">Semimajor Axis</span>
                  </p>
                  <p
                    class="text-sm md:text-lg font-semibold"
                  >
                    ${formatDistance(planet.semimajorAxis)}
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-circle"></i>
                    Mean Radius
                  </p>
                  <p class="text-lg font-semibold">
                    ${planet.meanRadius.toFixed(0)} km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-weight"></i>
                    Mass
                  </p>
                  <p class="text-lg font-semibold">
                    ${planet.mass.massValue} × 10^${planet.mass.massExponent} kg
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-compress"></i>
                    Density
                  </p>
                  <p class="text-lg font-semibold">
                    ${planet.density.toFixed(2)} g/cm³
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-sync-alt"></i>
                    Orbital Period
                  </p>
                  <p class="text-lg font-semibold">
                    ${planet.sideralOrbit} days
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-redo"></i>
                    Rotation Period
                  </p>
                  <p class="text-lg font-semibold">
                    ${planet.sideralRotation.toFixed(2)} hours
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-moon"></i>
                    Moons
                  </p>
                  <p class="text-lg font-semibold">${planet.moons?.length || 0}</p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-arrows-alt-v"></i>
                    Gravity
                  </p>
                  <p class="text-lg font-semibold">
                    ${planet.gravity.toFixed(2)} m/s²
                  </p>
                </div>`;

  orbitalCharacteristics.innerHTML = `
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                   <span class="text-slate-400">Perihelion</span>
                   <span class="font-semibold">${formatDistance(planet.perihelion)}</span>
                </div>

                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                   <span class="text-slate-400">Aphelion</span>
                   <span class="font-semibold">${formatDistance(planet.aphelion)}</span>
                </div>

                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                   <span class="text-slate-400">Eccentricity</span>
                   <span class="font-semibold">${planet.eccentricity}</span>
                </div>

                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                   <span class="text-slate-400">Inclination</span>
                   <span class="font-semibold">${planet.inclination}°</span>
                </div>

                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                   <span class="text-slate-400">Axial Tilt</span>
                   <span class="font-semibold">${planet.axialTilt ?? "N/A"}°</span>
                </div>

                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                   <span class="text-slate-400">Avg Temperature</span>
                   <span class="font-semibold">${planet.avgTemp ? `${planet.avgTemp}°C` : "N/A"}</span>
                </div>

                <div class="flex justify-between items-center py-2">
                   <span class="text-slate-400">Escape Velocity</span>
                   <span class="font-semibold">${planet.escape.toLocaleString()} m/s</span>
                </div>
`;

  discoveryInfo.innerHTML = `<div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovered By</span>
                    <span
                      id="planet-discoverer"
                      class="font-semibold text-right"
                      >${planet.discoveredBy || "Known since antiquity"}</span
                    >
                </div>
                <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovery Date</span>
                    <span id="planet-discovery-date" class="font-semibold"
                      >${planet.discoveryDate || "Ancient"}</span
                    >
                  </div>
                <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Body Type</span>
                    <span id="planet-body-type" class="font-semibold"
                      >${planet.bodyType}</span
                    >
                  </div>
                <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Volume</span>
                    <span id="planet-volume" class="font-semibold">${planet.vol.volValue} × 10^${planet.vol.volExponent} km³</span>
                  </div>
                </div>`;

  planetFacts.innerHTML = `
                <li class="flex items-start">
                   <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                   <span>Mass: ${planet.mass.massValue} × 10^${planet.mass.massExponent} kg</span>
                </li>
                <li class="flex items-start">
                   <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                   <span>Surface gravity: ${planet.gravity} m/s²</span>
                </li>
                <li class="flex items-start">
                   <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                   <span>Density: ${planet.density} g/cm³</span>
                </li>
                <li class="flex items-start">
                   <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                   <span>Axial tilt: ${planet.axialTilt ?? "N/A"}°</span>
                </li>
  `;
}
function addPlanetEvents() {
  let cards = document.querySelectorAll(".planet-card");
  cards.forEach((card) => {
    card.addEventListener("click", function () {
      let planetId = this.dataset.planetId;
      let planet = planets.find((p) => p.id === planetId);

      if (!planet) return;
      showPlanetDetails(planet);
    });
  });
}

function displayComparisonTable() {
  let box = "";
  let planetColors = {
    mercure: "#6b7280",
    venus: "#fb923c",
    terre: "#3b82f6",
    mars: "#ef4444",
    jupiter: "#fdba74",
    saturne: "#fde047",
    uranus: "#22d3ee",
    neptune: "#2563eb",
  };
  planets.forEach((planet) => {
    let distanceAU = planet.semimajorAxis / 149597870.7;
    let diameter = Math.round(planet.meanRadius * 2);;
let massEarth =
  (planet.mass.massValue * 10 ** planet.mass.massExponent) /
  (5.97237 * 10 ** 24);
    let orbitalPeriod;

    if (planet.sideralOrbit < 365.25) {
      orbitalPeriod = `${planet.sideralOrbit.toFixed(0)} days`;
    } else {
      orbitalPeriod = `${(planet.sideralOrbit / 365.25).toFixed(1)} years`;
    }
    let type = "";
    let typeStyle = "";

    if (
      planet.englishName === "Mercury" ||
      planet.englishName === "Venus" ||
      planet.englishName === "Earth" ||
      planet.englishName === "Mars"
    ) {
      type = "Terrestrial";
      typeStyle = "background-color: #8B4F32; color: #fed7aa;";
    } else if (
      planet.englishName === "Jupiter" ||
      planet.englishName === "Saturn"
    ) {
      type = "Gas Giant";
      typeStyle = "background-color: #6240A3; color: #e9d5ff;";
    } else {
      type = "Ice Giant";
      typeStyle = "background-color: #2C56A1; color: #bfdbfe;";
    }
    console.log(planet.englishName, type, typeStyle);
    box += `<tr class="hover:bg-slate-800/30 ${planet.id === "terre" ? "bg-blue-500/5" : ""} transition-colors">
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
                      >
                        <div class="flex items-center space-x-2 md:space-x-3">
                          <div
                            class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                            style="background-color:${planetColors[planet.id]}"
                          ></div>
                          <span
                            class="font-semibold text-sm md:text-base whitespace-nowrap"
                            >${planet.englishName}</span
                          >
                        </div>
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${distanceAU.toFixed(2)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${diameter.toLocaleString()}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${massEarth.toFixed(3)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${orbitalPeriod}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${planet.moons?.length || 0}
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span
                          class="px-2 py-1 rounded text-xs"  style="${typeStyle}"
                          >${type}</span
                        >
                      </td>
                    </tr>
    `;
  });

  comparison.innerHTML = box;
}

loadPlanets();

sidebarToggle.addEventListener("click", function (e) {
  e.stopPropagation();

  sidebar.classList.add("active");
  sidebarOverlay.classList.add("active");
});
sidebarOverlay.addEventListener("click", function () {
  sidebar.classList.remove("active");
  sidebarOverlay.classList.remove("active");
});
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (window.innerWidth < 1024) {
      sidebar.classList.remove("active");
      sidebarOverlay.classList.remove("active");
    }
  });
});
