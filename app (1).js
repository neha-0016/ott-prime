/* ==========================================================================
   PRIME VIDEO OTT CLONE - CORE LOGIC
   Vanilla ES6 JavaScript for Slider, Search, Modal, Watchlist & Custom Player
   ========================================================================== */

// 1. Curated Mock Movie Database
const moviesDatabase = [
  {
    id: "the-boys",
    title: "The Boys",
    description: "In a world where superheroes embrace the darker side of their massive celebrity and fame, a group of vigilantes known informally as 'the boys' set out to take down corrupt superheroes with no more than blue-collar grit and a willingness to fight dirty.",
    rating: "8.7",
    year: "2024",
    ageRating: "18+",
    type: "TV Show",
    duration: "4 Seasons",
    genres: ["Action", "Drama", "Sci-Fi"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    cast: ["Karl Urban", "Jack Quaid", "Antony Starr", "Erin Moriarty"],
    director: "Eric Kripke"
  },
  {
    id: "rings-of-power",
    title: "The Lord of the Rings: The Rings of Power",
    description: "Epic drama set thousands of years before the events of J.R.R. Tolkien's The Hobbit and The Lord of the Rings follows an ensemble cast of characters, both familiar and new, as they confront the long-feared re-emergence of evil to Middle-earth.",
    rating: "7.0",
    year: "2024",
    ageRating: "13+",
    type: "TV Show",
    duration: "2 Seasons",
    genres: ["Fantasy", "Adventure", "Drama"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    cast: ["Morfydd Clark", "Mike Wood", "Ismael Cruz Cordova", "Robert Aramayo"],
    director: "J.D. Payne & Patrick McKay"
  },
  {
    id: "fallout",
    title: "Fallout",
    description: "In a future, post-apocalyptic Los Angeles, citizens must live in underground bunkers to protect themselves from radiation, mutants, and bandits. 200 years after the apocalypse, a gentle dweller of Vault 33 is forced to venture into the incredibly hostile Wasteland.",
    rating: "8.4",
    year: "2024",
    ageRating: "18+",
    type: "TV Show",
    duration: "1 Season",
    genres: ["Sci-Fi", "Action", "Adventure"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    cast: ["Ella Purnell", "Aaron Moten", "Walton Goggins", "Kyle MacLachlan"],
    director: "Jonathan Nolan"
  },
  {
    id: "reacher",
    title: "Reacher",
    description: "Veteran military police investigator Jack Reacher is falsely accused of murder and finds himself in the middle of a deadly conspiracy full of dirty cops, shady businessmen and scheming politicians. With nothing but his wits, he must figure out what is happening.",
    rating: "8.1",
    year: "2023",
    ageRating: "16+",
    type: "TV Show",
    duration: "2 Seasons",
    genres: ["Action", "Crime", "Thriller"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    cast: ["Alan Ritchson", "Malcolm Goodwin", "Willa Fitzgerald"],
    director: "Nick Santora"
  },
  {
    id: "invincible",
    title: "Invincible",
    description: "An adult animated superhero show that revolves around 17-year-old Mark Grayson, who's just like every other guy his age — except his father is the most powerful superhero on the planet, Omni-Man. But as Mark develops powers of his own, he discovers his father's legacy may not be as heroic as it seems.",
    rating: "8.7",
    year: "2024",
    ageRating: "18+",
    type: "TV Show",
    duration: "2 Seasons",
    genres: ["Animation", "Action", "Sci-Fi"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    cast: ["Steven Yeun", "Sandra Oh", "J.K. Simmons", "Zazie Beetz"],
    director: "Robert Kirkman"
  },
  {
    id: "jack-ryan",
    title: "Tom Clancy's Jack Ryan",
    description: "Up-and-coming CIA analyst Jack Ryan is thrust into a dangerous field assignment as he uncovers a pattern in terrorist communication that launches him into the center of a treacherous gambit.",
    rating: "8.0",
    year: "2023",
    ageRating: "16+",
    type: "TV Show",
    duration: "4 Seasons",
    genres: ["Action", "Thriller"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    cast: ["John Krasinski", "Wendell Pierce", "Michael Kelly"],
    director: "Carlton Cuse & Graham Roland"
  },
  {
    id: "fleabag",
    title: "Fleabag",
    description: "A dry-witted woman, known only as Fleabag, navigates life and love in London while trying to cope with tragedy. The angry, grief-riddled woman tries to heal while rejecting anyone who tries to help her, maintaining her bravado through it all.",
    rating: "8.7",
    year: "2019",
    ageRating: "18+",
    type: "TV Show",
    duration: "2 Seasons",
    genres: ["Comedy", "Drama"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    cast: ["Phoebe Waller-Bridge", "Sian Clifford", "Olivia Colman", "Andrew Scott"],
    director: "Phoebe Waller-Bridge"
  },
  {
    id: "mrs-maisel",
    title: "The Marvelous Mrs. Maisel",
    description: "A housewife in 1958 New York decides to become a stand-up comic after her husband leaves her. She discovers her own voice, breaks societal boundaries, and climbs the comedy ladder.",
    rating: "8.7",
    year: "2023",
    ageRating: "15+",
    type: "TV Show",
    duration: "5 Seasons",
    genres: ["Comedy", "Drama"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    cast: ["Rachel Brosnahan", "Alex Borstein", "Michael Zegen", "Tony Shalhoub"],
    director: "Amy Sherman-Palladino"
  },
  {
    id: "interstellar",
    title: "Interstellar",
    description: "When Earth becomes uninhabitable, a team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival. In a race against time, a father must choose between saving his children or the future of the human race.",
    rating: "8.7",
    year: "2014",
    ageRating: "13+",
    type: "Movie",
    duration: "2h 49m",
    genres: ["Sci-Fi", "Drama", "Adventure"],
    isPrime: false,
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
    director: "Christopher Nolan"
  },
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb. Exploring his brilliance, his conflicts, and his ultimate political fall in the post-war era.",
    rating: "8.4",
    year: "2023",
    ageRating: "15+",
    type: "Movie",
    duration: "3h 0m",
    genres: ["Biography", "Drama", "History"],
    isPrime: false,
    thumbnail: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr."],
    director: "Christopher Nolan"
  },
  {
    id: "knives-out",
    title: "Knives Out",
    description: "A detective investigates the death of the patriarch of an eccentric, combative family. When everyone is a suspect, detective Benoit Blanc must peel back the layers of deceit to uncover the truth.",
    rating: "7.9",
    year: "2019",
    ageRating: "13+",
    type: "Movie",
    duration: "2h 10m",
    genres: ["Comedy", "Mystery", "Crime"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    cast: ["Daniel Craig", "Chris Evans", "Ana de Armas", "Jamie Lee Curtis"],
    director: "Rian Johnson"
  },
  {
    id: "grand-tour",
    title: "The Grand Tour",
    description: "Jeremy Clarkson, Richard Hammond, and James May travel the globe driving various vehicles, testing speed, and completing hilarious and extreme challenges in this high-octane automotive comedy series.",
    rating: "8.7",
    year: "2024",
    ageRating: "13+",
    type: "TV Show",
    duration: "5 Seasons",
    genres: ["Comedy", "Talk-Show"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    cast: ["Jeremy Clarkson", "Richard Hammond", "James May"],
    director: "Phil Churchward"
  },
  {
    id: "citadel",
    title: "Citadel",
    description: "Global spy agency Citadel has fallen, and its agents' memories were wiped. Now, a powerful syndicate, Manticore, is rising in the vacuum. Can the elite agents piece together their pasts and fight back?",
    rating: "6.2",
    year: "2023",
    ageRating: "16+",
    type: "TV Show",
    duration: "1 Season",
    genres: ["Action", "Sci-Fi", "Thriller"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    cast: ["Priyanka Chopra Jonas", "Richard Madden", "Stanley Tucci"],
    director: "Newton Thomas Sigel"
  },
  {
    id: "terminal-list",
    title: "The Terminal List",
    description: "A former Navy SEAL officer investigates why his entire platoon was ambushed during a high-stakes covert mission. As he discovers deep-seated conspiracies, he sets out on a relentless path of vengeance.",
    rating: "7.9",
    year: "2022",
    ageRating: "18+",
    type: "TV Show",
    duration: "1 Season",
    genres: ["Action", "Thriller", "Drama"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    cast: ["Chris Pratt", "Constance Wu", "Taylor Kitsch", "Riley Keough"],
    director: "Antoine Fuqua"
  },
  {
    id: "upload",
    title: "Upload",
    description: "A man is able to choose his own afterlife after his premature death by having his consciousness uploaded into a virtual world. As he adjusts to his new life and befriends his customer service 'angel', questions about his death arise.",
    rating: "7.9",
    year: "2023",
    ageRating: "16+",
    type: "TV Show",
    duration: "3 Seasons",
    genres: ["Comedy", "Mystery", "Sci-Fi"],
    isPrime: true,
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600",
    backdrop: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    cast: ["Robbie Amell", "Andy Allo", "Allegra Edwards"],
    director: "Greg Daniels"
  }
];

// 2. Global State Variable References
let watchlist = JSON.parse(localStorage.getItem('pv_watchlist')) || [];
let isLoggedIn = false;
let currentSlide = 0;
let slideIntervalTimer = null;

// DOM Element Selectors
const navbar = document.getElementById('navbar');
const browseMenu = document.getElementById('browseMenu');
const authBtn = document.getElementById('authBtn');
const watchlistIndicator = document.getElementById('watchlistIndicator');
const watchlistBadge = document.getElementById('watchlistBadge');
const watchlistSection = document.getElementById('watchlistSection');
const watchlistTrack = document.getElementById('watchlistTrack');
const searchInput = document.getElementById('searchInput');
const searchClearBtn = document.getElementById('searchClearBtn');
const searchResultsSection = document.getElementById('searchResultsSection');
const searchResultsGrid = document.getElementById('searchResultsGrid');
const searchQueryText = document.getElementById('searchQueryText');
const defaultBrowseView = document.getElementById('defaultBrowseView');

// Hero Slider selectors
const sliderWrapper = document.getElementById('sliderWrapper');
const sliderDots = document.getElementById('sliderDots');
const heroPrevBtn = document.getElementById('heroPrevBtn');
const heroNextBtn = document.getElementById('heroNextBtn');

// Modals selectors
const detailModal = document.getElementById('detailModal');
const closeDetailModal = document.getElementById('closeDetailModal');
const videoPlayerOverlay = document.getElementById('videoPlayerOverlay');

// Main Initialization on load
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initHeroSlider();
  populateCarousels();
  initFaqAccordion();
  initSearch();
  initDetailModalTabs();
  initWatchlist();
  initAuthToggle();
});

// ==========================================================================
// A. NAVBAR & AUTH STATES
// ==========================================================================
function initNavbarScroll() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

function initAuthToggle() {
  authBtn.addEventListener('click', () => {
    isLoggedIn = !isLoggedIn;
    if (isLoggedIn) {
      // Transition to Member Mode
      authBtn.textContent = 'Sign Out';
      authBtn.className = 'btn btn-secondary btn-sm';
      browseMenu.classList.add('active');
      watchlistIndicator.style.display = 'block';
      if (watchlist.length > 0) {
        watchlistSection.style.display = 'block';
      }
      showToast('Welcome back to Prime Video!');
    } else {
      // Transition back to Landing Offer Mode
      authBtn.textContent = 'Sign In';
      authBtn.className = 'btn btn-primary btn-sm login-btn';
      browseMenu.classList.remove('active');
      watchlistIndicator.style.display = 'none';
      watchlistSection.style.display = 'none';
      showToast('Signed out successfully.');
    }
    // Update carousels to reflect subscription changes (like play trailer buttons or locks)
    populateCarousels();
  });
}

function showToast(message) {
  // Simple check/remove existing
  const existingToast = document.querySelector('.pv-toast');
  if (existingToast) existingToast.remove();

  const toast = document.createElement('div');
  toast.className = 'pv-toast';
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background-color: var(--color-bg-card);
    border-left: 4px solid var(--color-brand);
    color: #ffffff;
    padding: 16px 24px;
    border-radius: var(--border-radius-sm);
    box-shadow: var(--shadow-card);
    z-index: 4000;
    font-weight: 500;
    transition: transform 0.3s ease, opacity 0.3s ease;
    transform: translateY(20px);
    opacity: 0;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // Trigger animation frame
  setTimeout(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  }, 50);

  // Auto remove
  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ==========================================================================
// B. HERO SLIDER BANNER CAROUSEL
// ==========================================================================
function initHeroSlider() {
  // Pick top 4 premium items for sliding banner
  const featuredIds = ["the-boys", "fallout", "rings-of-power", "mrs-maisel"];
  const featuredList = moviesDatabase.filter(m => featuredIds.includes(m.id));

  // Build Slides DOM
  sliderWrapper.innerHTML = '';
  sliderDots.innerHTML = '';

  featuredList.forEach((movie, index) => {
    // Slide Wrapper item
    const slide = document.createElement('div');
    slide.className = `slide-item ${index === 0 ? 'active' : ''}`;
    slide.dataset.index = index;
    
    slide.innerHTML = `
      <img src="${movie.backdrop}" alt="${movie.title}" class="slide-image">
      <div class="slide-gradient"></div>
      <div class="slide-content">
        <div class="slide-brand">
          <i class="fab fa-amazon"></i> <span>ORIGINAL</span>
        </div>
        <h1 class="slide-title">${movie.title}</h1>
        <div class="slide-meta">
          <span class="badge-rating"><i class="fas fa-star text-gold"></i> ${movie.rating}</span>
          <span class="badge-age">${movie.ageRating}</span>
          <span>${movie.duration || movie.type}</span>
          <span>${movie.year}</span>
        </div>
        <p class="slide-desc">${movie.description}</p>
        <div class="slide-actions">
          <button class="btn btn-primary btn-md hero-play-btn" data-movie-id="${movie.id}">
            <i class="fas fa-play"></i> Watch Now
          </button>
          <button class="btn btn-secondary btn-md hero-info-btn" data-movie-id="${movie.id}">
            <i class="fas fa-circle-info"></i> More Details
          </button>
        </div>
      </div>
    `;
    sliderWrapper.appendChild(slide);

    // Slide Dot indicator
    const dot = document.createElement('span');
    dot.className = `dot ${index === 0 ? 'active' : ''}`;
    dot.dataset.index = index;
    dot.addEventListener('click', () => goToSlide(index));
    sliderDots.appendChild(dot);
  });

  // Attach Action Button Handlers inside Slider
  sliderWrapper.querySelectorAll('.hero-play-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const mid = e.currentTarget.dataset.movieId;
      const movie = moviesDatabase.find(m => m.id === mid);
      if (movie) playVideo(movie.videoUrl, movie.title);
    });
  });

  sliderWrapper.querySelectorAll('.hero-info-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      openDetailModal(e.currentTarget.dataset.movieId);
    });
  });

  // Navigation Arrows
  heroPrevBtn.addEventListener('click', prevSlide);
  heroNextBtn.addEventListener('click', nextSlide);

  // Auto-play interval
  startSlideTimer();
}

function startSlideTimer() {
  clearInterval(slideIntervalTimer);
  slideIntervalTimer = setInterval(nextSlide, 6000);
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.slide-item');
  const dots = document.querySelectorAll('.dot');
  if (index >= slides.length) index = 0;
  if (index < 0) index = slides.length - 1;

  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));

  slides[index].classList.add('active');
  dots[index].classList.add('active');
  currentSlide = index;
  startSlideTimer(); // Reset timer on manual nav
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

// ==========================================================================
// C. POPULATE MOVIE ROW CAROUSELS
// ==========================================================================
function populateCarousels() {
  // Filters for Rows
  const originals = moviesDatabase.filter(m => m.isPrime && m.type === "TV Show");
  const trending = moviesDatabase.filter(m => m.type === "Movie");
  const tvSeries = moviesDatabase.filter(m => m.type === "TV Show" && !m.isPrime);
  const actionSciFi = moviesDatabase.filter(m => m.genres.includes("Sci-Fi") || m.genres.includes("Action"));

  renderMovieRow(originals, 'originalsTrack');
  renderMovieRow(trending, 'trendingMoviesTrack');
  renderMovieRow(tvSeries, 'topTvTrack');
  renderMovieRow(actionSciFi, 'sciFiTrack');
  
  // Set up carousel arrow navigations
  document.querySelectorAll('.carousel-container').forEach(container => {
    const track = container.querySelector('.carousel-track');
    const prevBtn = container.querySelector('.prev-btn');
    const nextBtn = container.querySelector('.next-btn');

    if (track && prevBtn && nextBtn) {
      // Toggle button visibility based on scroll position
      const toggleButtons = () => {
        prevBtn.style.visibility = track.scrollLeft <= 0 ? 'hidden' : 'visible';
        nextBtn.style.visibility = track.scrollLeft + track.clientWidth >= track.scrollWidth - 10 ? 'hidden' : 'visible';
      };
      
      track.addEventListener('scroll', toggleButtons);
      window.addEventListener('resize', toggleButtons);
      
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -track.clientWidth * 0.8, behavior: 'smooth' });
      });
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: track.clientWidth * 0.8, behavior: 'smooth' });
      });

      // Initial check
      setTimeout(toggleButtons, 100);
    }
  });
}

function createMovieCard(movie) {
  const isAdded = watchlist.includes(movie.id);
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.dataset.id = movie.id;
  
  card.innerHTML = `
    ${movie.isPrime ? `
      <div class="card-prime-badge">
        <i class="fab fa-amazon"></i> <span>prime</span>
      </div>
    ` : ''}
    <img src="${movie.thumbnail}" alt="${movie.title}" class="card-thumbnail" loading="lazy">
    <div class="card-overlay">
      <h3 class="card-title">${movie.title}</h3>
      <div class="card-meta">
        <span><i class="fas fa-star text-gold"></i> ${movie.rating}</span>
        <span class="badge-age">${movie.ageRating}</span>
        <span>${movie.year}</span>
      </div>
      <div class="card-actions">
        <button class="btn-play card-play-btn" data-id="${movie.id}" title="Watch Now">
          <i class="fas fa-play"></i>
        </button>
        <button class="btn-list card-list-btn" data-id="${movie.id}" title="${isAdded ? 'Remove from Watchlist' : 'Add to Watchlist'}">
          <i class="fas ${isAdded ? 'fa-check' : 'fa-plus'}"></i>
        </button>
        <button class="btn-info card-info-btn" data-id="${movie.id}" title="More Details">
          <i class="fas fa-info"></i>
        </button>
      </div>
    </div>
  `;

  // Attach card event listeners to controls
  card.querySelector('.card-play-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    playVideo(movie.videoUrl, movie.title);
  });

  card.querySelector('.card-list-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleWatchlist(movie.id);
  });

  card.querySelector('.card-info-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    openDetailModal(movie.id);
  });

  // Clicking anywhere on card opens detail modal
  card.addEventListener('click', () => {
    openDetailModal(movie.id);
  });

  return card;
}

function renderMovieRow(movies, trackId) {
  const track = document.getElementById(trackId);
  if (!track) return;
  track.innerHTML = '';
  movies.forEach(movie => {
    track.appendChild(createMovieCard(movie));
  });
}

// ==========================================================================
// D. WATCHLIST LOGIC ("MY STUFF")
// ==========================================================================
function initWatchlist() {
  updateWatchlistUI();
  
  // Watchlist navbar indicator click toggles viewport scroll to Watchlist Section
  watchlistIndicator.addEventListener('click', () => {
    if (isLoggedIn && watchlist.length > 0) {
      watchlistSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (!isLoggedIn) {
      showToast('Please sign in to access your Watchlist.');
    } else {
      showToast('Your Watchlist is empty. Add titles to get started.');
    }
  });
}

function toggleWatchlist(movieId) {
  const index = watchlist.indexOf(movieId);
  if (index > -1) {
    watchlist.splice(index, 1);
    showToast('Removed from Watchlist');
  } else {
    watchlist.push(movieId);
    showToast('Added to Watchlist');
  }
  
  localStorage.setItem('pv_watchlist', JSON.stringify(watchlist));
  updateWatchlistUI();
  
  // Refresh standard carousel list buttons
  populateCarousels();
  
  // If search section is active, refresh cards in search results grid
  if (searchResultsSection.style.display === 'block') {
    performSearch(searchInput.value);
  }
}

function updateWatchlistUI() {
  // Update Navbar indicators
  watchlistBadge.textContent = watchlist.length;
  
  if (isLoggedIn && watchlist.length > 0) {
    watchlistSection.style.display = 'block';
    
    // Filter database for watched items
    const watchedMovies = moviesDatabase.filter(m => watchlist.includes(m.id));
    watchlistTrack.innerHTML = '';
    
    watchedMovies.forEach(movie => {
      watchlistTrack.appendChild(createMovieCard(movie));
    });
  } else {
    watchlistSection.style.display = 'none';
  }
}

// ==========================================================================
// E. INTERACTIVE DETAILS MODAL & DETAILS TABS
// ==========================================================================
function openDetailModal(movieId) {
  const movie = moviesDatabase.find(m => m.id === movieId);
  if (!movie) return;

  // Set elements content
  document.getElementById('modalBackdrop').src = movie.backdrop;
  document.getElementById('modalTitle').textContent = movie.title;
  document.getElementById('modalRating').textContent = movie.rating;
  document.getElementById('modalReviewsRating').textContent = movie.rating;
  document.getElementById('modalYear').textContent = movie.year;
  document.getElementById('modalAgeRating').textContent = movie.ageRating;
  document.getElementById('modalDuration').textContent = movie.duration || movie.type;
  document.getElementById('modalType').textContent = movie.type;
  document.getElementById('modalDescription').textContent = movie.description;
  document.getElementById('modalCastList').textContent = movie.cast.join(', ');
  document.getElementById('modalDirector').textContent = movie.director;

  // Toggle Prime Logo badge
  const primeBadge = document.getElementById('modalPrimeBadge');
  if (movie.isPrime) {
    primeBadge.style.display = 'flex';
  } else {
    primeBadge.style.display = 'none';
  }

  // Set Modal genres pills
  const genresRow = document.getElementById('modalGenres');
  genresRow.innerHTML = '';
  movie.genres.forEach(g => {
    const pill = document.createElement('span');
    pill.className = 'genre-pill';
    pill.textContent = g;
    genresRow.appendChild(pill);
  });

  // Watchlist Modal Button Setup
  const watchlistBtn = document.getElementById('modalWatchlistBtn');
  const updateModalWatchlistBtn = () => {
    const isAdded = watchlist.includes(movie.id);
    watchlistBtn.title = isAdded ? 'Remove from Watchlist' : 'Add to Watchlist';
    watchlistBtn.innerHTML = `<i class="fas ${isAdded ? 'fa-check' : 'fa-plus'}"></i>`;
  };
  updateModalWatchlistBtn();

  // Reset watchlist event on modal button click
  // Remove existing listeners by cloning button
  const newWatchlistBtn = watchlistBtn.cloneNode(true);
  watchlistBtn.parentNode.replaceChild(newWatchlistBtn, watchlistBtn);
  newWatchlistBtn.addEventListener('click', () => {
    toggleWatchlist(movie.id);
    updateModalWatchlistBtn();
    // Re-bind click event to matching selector
    newWatchlistBtn.innerHTML = `<i class="fas ${watchlist.includes(movie.id) ? 'fa-check' : 'fa-plus'}"></i>`;
  });

  // Play controls inside modal
  const playBtn = document.getElementById('modalPlayBtn');
  const newPlayBtn = playBtn.cloneNode(true);
  playBtn.parentNode.replaceChild(newPlayBtn, playBtn);
  newPlayBtn.addEventListener('click', () => {
    closeModal();
    playVideo(movie.videoUrl, movie.title);
  });

  const trailerBtn = document.getElementById('modalTrailerBtn');
  const newTrailerBtn = trailerBtn.cloneNode(true);
  trailerBtn.parentNode.replaceChild(newTrailerBtn, trailerBtn);
  newTrailerBtn.addEventListener('click', () => {
    closeModal();
    playVideo(movie.videoUrl, `${movie.title} - Official Trailer`);
  });

  // Load Related movie recommendations (Titles sharing at least one genre, excluding self)
  const relatedList = moviesDatabase.filter(m => m.id !== movie.id && m.genres.some(g => movie.genres.includes(g))).slice(0, 4);
  const relatedGrid = document.getElementById('modalRelatedGrid');
  relatedGrid.innerHTML = '';
  
  relatedList.forEach(rel => {
    const relCard = document.createElement('div');
    relCard.className = 'movie-card';
    relCard.style.flex = 'auto'; // Flex override inside grid
    relCard.dataset.id = rel.id;
    
    relCard.innerHTML = `
      <img src="${rel.thumbnail}" alt="${rel.title}" class="card-thumbnail">
      <div class="card-overlay">
        <h4 class="card-title" style="font-size: 0.85rem;">${rel.title}</h4>
        <div class="card-meta" style="font-size: 0.65rem;">
          <span>${rel.rating}</span>
          <span class="badge-age">${rel.ageRating}</span>
        </div>
      </div>
    `;
    relCard.addEventListener('click', () => {
      // Re-populate modal with new related title
      openDetailModal(rel.id);
    });
    relatedGrid.appendChild(relCard);
  });

  // Set default Synopsis active tab
  triggerTab('synopsis');

  // Display the Modal
  detailModal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock background scroll
}

function initDetailModalTabs() {
  document.querySelectorAll('.modal-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tabName = e.currentTarget.dataset.tab;
      triggerTab(tabName);
    });
  });

  closeDetailModal.addEventListener('click', closeModal);
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) closeModal();
  });
}

function triggerTab(tabName) {
  // Toggle tab buttons
  document.querySelectorAll('.modal-tabs .tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  
  // Toggle contents
  document.querySelectorAll('.modal-details .tab-content').forEach(content => {
    content.classList.toggle('active', content.id === `tab-${tabName}`);
  });
}

function closeModal() {
  detailModal.classList.remove('active');
  document.body.style.overflow = ''; // Restore scroll
}

// ==========================================================================
// F. LIVE SEARCH CONTROLLER
// ==========================================================================
function initSearch() {
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    if (query.length > 0) {
      searchClearBtn.style.display = 'block';
      defaultBrowseView.style.display = 'none';
      searchResultsSection.style.display = 'block';
      searchQueryText.textContent = `for "${query}"`;
      performSearch(query);
    } else {
      clearSearch();
    }
  });

  searchClearBtn.addEventListener('click', clearSearch);
}

function performSearch(query) {
  const lowercaseQuery = query.toLowerCase();
  
  // Filter matches in Title, Genres, Cast, Description
  const matched = moviesDatabase.filter(movie => {
    return movie.title.toLowerCase().includes(lowercaseQuery) ||
           movie.description.toLowerCase().includes(lowercaseQuery) ||
           movie.genres.some(g => g.toLowerCase().includes(lowercaseQuery)) ||
           movie.cast.some(c => c.toLowerCase().includes(lowercaseQuery));
  });

  // Render items in grid layout
  searchResultsGrid.innerHTML = '';
  
  if (matched.length > 0) {
    matched.forEach(movie => {
      searchResultsGrid.appendChild(createMovieCard(movie));
    });
  } else {
    searchResultsGrid.innerHTML = `
      <div class="search-no-results" style="grid-column: 1 / -1; text-align: center; padding: 60px 0; color: var(--color-text-secondary);">
        <i class="fas fa-clapperboard" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.5;"></i>
        <h3>No results found</h3>
        <p>Try searching for a different movie name, category genre, or actor cast.</p>
      </div>
    `;
  }
}

function clearSearch() {
  searchInput.value = '';
  searchClearBtn.style.display = 'none';
  searchResultsSection.style.display = 'none';
  defaultBrowseView.style.display = 'block';
}

// ==========================================================================
// G. FAQ INTERACTIVE ACCORDION
// ==========================================================================
function initFaqAccordion() {
  document.querySelectorAll('.faq-item .faq-question').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const item = e.currentTarget.parentNode;
      const isActive = item.classList.contains('active');
      
      // Close all others
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      
      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ==========================================================================
// H. CUSTOM STREAMING VIDEO MEDIA PLAYER OVERLAY
// ==========================================================================
const videoPlayer = document.getElementById('mainVideoPlayer');
const playPauseBtn = document.getElementById('playerPlayPauseBtn');
const hugePlayBtn = document.getElementById('playerHugePlayBtn');
const rewindBtn = document.getElementById('playerRewindBtn');
const forwardBtn = document.getElementById('playerForwardBtn');
const muteBtn = document.getElementById('playerMuteBtn');
const volumeSliderBar = document.getElementById('volumeSliderBar');
const volumeSliderFill = document.getElementById('volumeSliderFill');
const playerProgressBar = document.getElementById('playerProgressBar');
const playerProgressCurrent = document.getElementById('playerProgressCurrent');
const playerProgressBuffered = document.getElementById('playerProgressBuffered');
const playerProgressHandle = document.getElementById('playerProgressHandle');
const timeElapsed = document.getElementById('playerTimeElapsed');
const timeDuration = document.getElementById('playerTimeDuration');
const playerVideoTitle = document.getElementById('playerVideoTitle');
const speedBtn = document.getElementById('playerSpeedBtn');
const speedDropdown = document.getElementById('playerSpeedDropdown');
const pipBtn = document.getElementById('playerPipBtn');
const fullscreenBtn = document.getElementById('playerFullscreenBtn');
const playerCloseBtn = document.getElementById('playerCloseBtn');
const playerMiddleOverlay = document.getElementById('playerMiddleOverlay');
const playerControlsHUD = document.querySelector('.player-controls-overlay');

let mouseMoveTimeout;

function playVideo(videoUrl, title) {
  // Populate player assets
  videoPlayer.src = videoUrl;
  playerVideoTitle.textContent = title;
  
  // Show Player View
  videoPlayerOverlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // Disable page scrolling
  
  // Auto play video
  videoPlayer.load();
  const playPromise = videoPlayer.play();
  
  if (playPromise !== undefined) {
    playPromise.then(() => {
      updatePlayIcons(true);
    }).catch(error => {
      console.log("Auto-play blocked, showing overlay actions", error);
      updatePlayIcons(false);
    });
  }

  initPlayerControls();
}

function updatePlayIcons(isPlaying) {
  if (isPlaying) {
    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    hugePlayBtn.style.display = 'none';
  } else {
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    hugePlayBtn.style.display = 'flex';
    hugePlayBtn.innerHTML = '<i class="fas fa-play"></i>';
  }
}

function initPlayerControls() {
  // Clear any existing bindings
  // Re-bind controls listeners
  videoPlayer.removeEventListener('timeupdate', updateProgressBar);
  videoPlayer.addEventListener('timeupdate', updateProgressBar);

  videoPlayer.removeEventListener('progress', updateBufferedProgress);
  videoPlayer.addEventListener('progress', updateBufferedProgress);

  // Play Pause events
  const togglePlay = () => {
    if (videoPlayer.paused) {
      videoPlayer.play();
      updatePlayIcons(true);
    } else {
      videoPlayer.pause();
      updatePlayIcons(false);
    }
  };

  playPauseBtn.onclick = togglePlay;
  hugePlayBtn.onclick = togglePlay;
  playerMiddleOverlay.onclick = (e) => {
    if (e.target === playerMiddleOverlay) {
      togglePlay();
    }
  };

  // Skip buttons
  rewindBtn.onclick = () => {
    videoPlayer.currentTime = Math.max(0, videoPlayer.currentTime - 10);
  };
  forwardBtn.onclick = () => {
    videoPlayer.currentTime = Math.min(videoPlayer.duration || 0, videoPlayer.currentTime + 10);
  };

  // Mute & Volume elements
  muteBtn.onclick = () => {
    videoPlayer.muted = !videoPlayer.muted;
    if (videoPlayer.muted) {
      muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
      volumeSliderFill.style.width = '0%';
    } else {
      updateVolumeIcon(videoPlayer.volume);
      volumeSliderFill.style.width = `${videoPlayer.volume * 100}%`;
    }
  };

  const handleVolumeChange = (e) => {
    const rect = volumeSliderBar.getBoundingClientRect();
    const width = rect.width;
    let clickX = e.clientX - rect.left;
    if (clickX < 0) clickX = 0;
    if (clickX > width) clickX = width;

    const volumeLevel = clickX / width;
    videoPlayer.volume = volumeLevel;
    videoPlayer.muted = false;
    volumeSliderFill.style.width = `${volumeLevel * 100}%`;
    updateVolumeIcon(volumeLevel);
  };

  volumeSliderBar.onmousedown = (e) => {
    handleVolumeChange(e);
    document.onmousemove = handleVolumeChange;
    document.onmouseup = () => {
      document.onmousemove = null;
      document.onmouseup = null;
    };
  };

  // Custom Progress Bar Click to seek
  const handleSeek = (e) => {
    if (!videoPlayer.duration) return;
    const rect = playerProgressBar.getBoundingClientRect();
    const width = rect.width;
    let clickX = e.clientX - rect.left;
    if (clickX < 0) clickX = 0;
    if (clickX > width) clickX = width;

    const seekTime = (clickX / width) * videoPlayer.duration;
    videoPlayer.currentTime = seekTime;
  };

  playerProgressBar.onmousedown = (e) => {
    handleSeek(e);
    document.onmousemove = handleSeek;
    document.onmouseup = () => {
      document.onmousemove = null;
      document.onmouseup = null;
    };
  };

  // Playback speeds
  speedBtn.onclick = (e) => {
    e.stopPropagation();
    speedDropdown.classList.toggle('active');
  };

  document.querySelectorAll('.speed-dropdown button').forEach(btn => {
    btn.onclick = (e) => {
      const speed = parseFloat(e.currentTarget.dataset.speed);
      videoPlayer.playbackRate = speed;
      speedBtn.textContent = `${speed}x`;
      
      document.querySelectorAll('.speed-dropdown button').forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      speedDropdown.classList.remove('active');
    };
  });

  // Hide speed dropdown when clicking elsewhere
  window.onclick = () => {
    speedDropdown.classList.remove('active');
  };

  // PiP mode
  pipBtn.onclick = async () => {
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await videoPlayer.requestPictureInPicture();
      }
    } catch (err) {
      console.log("Picture in Picture failed", err);
    }
  };

  // Full Screen
  fullscreenBtn.onclick = () => {
    const container = document.querySelector('.player-container');
    if (!document.fullscreenElement) {
      if (container.requestFullscreen) container.requestFullscreen();
      else if (container.webkitRequestFullscreen) container.webkitRequestFullscreen(); // Safari
      fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen(); // Safari
      fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
    }
  };

  // Close player
  playerCloseBtn.onclick = closePlayer;

  // Fade out HUD controls on mouse idle
  const playerContainer = document.querySelector('.player-container');
  const triggerHudActivity = () => {
    playerContainer.classList.add('controls-active');
    document.body.style.cursor = 'default';
    clearTimeout(mouseMoveTimeout);
    mouseMoveTimeout = setTimeout(() => {
      if (!videoPlayer.paused) {
        playerContainer.classList.remove('controls-active');
        document.body.style.cursor = 'none';
      }
    }, 3000);
  };

  playerContainer.onmousemove = triggerHudActivity;
  playerContainer.onclick = triggerHudActivity;
  triggerHudActivity();
}

function updateVolumeIcon(volume) {
  if (volume === 0) {
    muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
  } else if (volume < 0.5) {
    muteBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
  } else {
    muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
  }
}

function updateProgressBar() {
  if (!videoPlayer.duration) return;
  const current = videoPlayer.currentTime;
  const total = videoPlayer.duration;
  const percent = (current / total) * 100;

  playerProgressCurrent.style.width = `${percent}%`;
  playerProgressHandle.style.style = `left: ${percent}%`;
  playerProgressHandle.style.left = `${percent}%`;

  timeElapsed.textContent = formatTime(current);
  timeDuration.textContent = formatTime(total);
}

function updateBufferedProgress() {
  if (!videoPlayer.duration || videoPlayer.buffered.length === 0) return;
  const buffered = videoPlayer.buffered.end(videoPlayer.buffered.length - 1);
  const total = videoPlayer.duration;
  const percent = (buffered / total) * 100;
  playerProgressBuffered.style.width = `${percent}%`;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function closePlayer() {
  videoPlayer.pause();
  videoPlayer.src = "";
  videoPlayerOverlay.classList.remove('active');
  document.body.style.overflow = ''; // Restore page scrolling
  document.body.style.cursor = 'default';
}
