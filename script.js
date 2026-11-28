// =========================================================
// PROPERTY DATA — EDIT YOUR LISTINGS & IMAGE PATHS HERE
// =========================================================
// 📸 IMAGE GUIDE: 
// 1. Upload your property photos into the 'images' folder on GitHub.
// 2. Rename the photos exactly as shown below (e.g., 'bungalow-1.jpg').
// 3. If the photo doesn't load, a placeholder graphic will show up automatically.

const properties = [
  {
    id: 1,
    title: 'Modern Bungalow House',
    category: 'house',
    subtype: 'Bungalow',
    status: 'For Sale',
    price: '₱3,850,000',
    location: 'Lagao, General Santos City',
    barangay: 'Lagao',
    specs: '3 Beds · 2 Baths · 120 m²',
    featured: true,
    image: 'images/bungalow-1.jpg', // 👈 Make sure this exact file is in your images folder
    description:
      'Clean single-storey bungalow in a quiet Lagao subdivision with a fenced yard, carport, and easy access to schools and malls.',
    contact: 'Maria Santos · +63 917 210 4412',
  },
  {
    id: 2,
    title: 'Two-Storey Family Residence',
    category: 'house',
    subtype: 'Two-Storey',
    status: 'For Sale',
    price: '₱6,750,000',
    location: 'City Heights, General Santos City',
    barangay: 'City Heights',
    specs: '4 Beds · 3 Baths · 180 m²',
    featured: true,
    image: 'images/two-storey-1.jpg', // 👈 Make sure this exact file is in your images folder
    description:
      'Spacious minimalist two-storey home featuring an open living and dining area, balcony, and two-car garage.',
    contact: 'Carlo Mendoza · +63 918 552 9011',
  },
  {
    id: 3,
    title: 'Dadiangas Modern Apartment',
    category: 'apartment',
    subtype: 'Apartment',
    status: 'For Rent',
    price: '₱18,000 / mo',
    location: 'Dadiangas South, GenSan',
    barangay: 'Dadiangas',
    specs: '2 Beds · 1 Bath · 68 m²',
    featured: true,
    image: 'images/apartment-1.jpg', // 👈 Make sure this exact file is in your images folder
    description:
      'Bright, newly finished apartment unit close to downtown GenSan commercial areas, with own electric and water sub-meters.',
    contact: 'Elena Cruz · +63 917 884 3320',
  },
  {
    id: 4,
    title: 'Starter Bungalow Home',
    category: 'house',
    subtype: 'Bungalow',
    status: 'For Rent',
    price: '₱15,000 / mo',
    location: 'Apopong, General Santos City',
    barangay: 'Apopong',
    specs: '2 Beds · 1 Bath · 85 m²',
    featured: false,
    image: 'images/bungalow-2.jpg', // 👈 Make sure this exact file is in your images folder
    description:
      'Well-maintained bungalow house for rent with tiled flooring, kitchen cabinets, and concrete perimeter fence.',
    contact: 'Ramon Reyes · +63 927 441 7822',
  },
  {
    id: 5,
    title: 'Contemporary Two-Storey House',
    category: 'house',
    subtype: 'Two-Storey',
    status: 'For Rent',
    price: '₱28,000 / mo',
    location: 'San Isidro, General Santos City',
    barangay: 'San Isidro',
    specs: '3 Beds · 2 Baths · 150 m²',
    featured: false,
    image: 'images/two-storey-2.jpg', // 👈 Make sure this exact file is in your images folder
    description:
      'Move-in ready two-storey unit in San Isidro near groceries and main transport routes, ideal for growing families.',
    contact: 'Carlo Mendoza · +63 918 552 9011',
  },
  {
    id: 6,
    title: 'Fatima Student & Worker Unit',
    category: 'apartment',
    subtype: 'Apartment',
    status: 'For Rent',
    price: '₱8,500 / mo',
    location: 'Fatima, General Santos City',
    barangay: 'Fatima',
    specs: '1 Bed · 1 Bath · 36 m²',
    featured: false,
    image: 'images/apartment-2.jpg', // 👈 Make sure this exact file is in your images folder
    description:
      'Clean and secure one-bedroom apartment with gated parking and strong fiber internet coverage.',
    contact: 'Elena Cruz · +63 917 884 3320',
  },
  {
    id: 7,
    title: 'Titled Residential Lot',
    category: 'lot',
    subtype: 'Lot',
    status: 'For Sale',
    price: '₱1,450,000',
    location: 'Mabuhay, General Santos City',
    barangay: 'Mabuhay',
    specs: 'Lot Size: 200 m² · Clean Title',
    featured: false,
    image: 'images/lot-1.jpg', // 👈 Make sure this exact file is in your images folder
    description:
      'Flat, flood-free residential lot along a cemented barangay road in Mabuhay with ready access to water and power lines.',
    contact: 'Jose Villanueva · +63 917 603 1189',
  },
  {
    id: 8,
    title: 'Corner Commercial / Storage Lot',
    category: 'lot',
    subtype: 'Lot',
    status: 'For Rent',
    price: '₱25,000 / mo',
    location: 'Calumpang, General Santos City',
    barangay: 'Calumpang',
    specs: 'Lot Size: 350 m² · Corner Lot',
    featured: false,
    image: 'images/lot-2.jpg', // 👈 Make sure this exact file is in your images folder
    description:
      'Accessible corner lot near the Calumpang main road, suitable for small business operations, parking, or warehouse leasing.',
    contact: 'Jose Villanueva · +63 917 603 1189',
  },
];

// Fallback image if a local photo file hasn't been added yet
const FALLBACK_SVG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
      <rect width="800" height="520" fill="#dce5ee"/>
      <path d="M340 285l60-50 60 50v65h-120v-65z" fill="none" stroke="#587896" stroke-width="6" stroke-linejoin="round"/>
      <text x="400" y="390" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#587896">Add photo in images/ folder</text>
    </svg>`
  );

// Filter state for subpages
const pageFilters = {
  houseSubtype: 'all',
  houseStatus: 'all',
  apartmentStatus: 'all',
  lotStatus: 'all',
};

let selectedProperty = null;

// =========================================================
// NAVIGATION
// =========================================================
function navigateTo(pageName) {
  document.querySelectorAll('.page-view').forEach((view) => {
    view.classList.toggle('active', view.id === `view-${pageName}`);
  });

  document.querySelectorAll('.nav-link, .mobile-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.page === pageName);
  });

  // Close mobile menu after navigating
  const mobileNav = document.getElementById('mobile-nav');
  const menuToggle = document.getElementById('menu-toggle');
  mobileNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================
// RENDER PROPERTY CARDS
// =========================================================
function createPropertyCard(property) {
  const article = document.createElement('article');
  article.className = 'property-card';
  article.tabIndex = 0;

  const badgeClass = property.status === 'For Rent' ? 'badge rent' : 'badge';

  article.innerHTML = `
    <div class="card-media">
      <img src="${property.image}" alt="${property.title}" />
      <span class="${badgeClass}">${property.status}</span>
    </div>
    <div class="card-body">
      <p class="card-specs">${property.specs}</p>
      <h3 class="card-title">${property.title}</h3>
      <div class="card-footer">
        <div>
          <p class="card-price">${property.price}</p>
          <p class="card-location">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" stroke-width="1.7" />
              <circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.7" />
            </svg>
            ${property.location}
          </p>
        </div>
        <span class="card-arrow" aria-hidden="true">
          <svg class="icon-sm" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  `;

  // Apply fallback if image file doesn't exist yet
  const img = article.querySelector('img');
  img.addEventListener('error', () => {
    img.src = FALLBACK_SVG;
  });

  article.addEventListener('click', () => openModal(property));
  article.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openModal(property);
    }
  });

  return article;
}

function renderGrid(containerId, items) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        No properties matched your selected filters. Try choosing a different category or location.
      </div>
    `;
    return;
  }

  items.forEach((item) => container.appendChild(createPropertyCard(item)));
}

function renderAllSubpages() {
  const houses = properties.filter((p) => {
    const matchCategory = p.category === 'house';
    const matchSubtype = pageFilters.houseSubtype === 'all' || p.subtype === pageFilters.houseSubtype;
    const matchStatus = pageFilters.houseStatus === 'all' || p.status === pageFilters.houseStatus;
    return matchCategory && matchSubtype && matchStatus;
  });
  renderGrid('houses-grid', houses);

  const apartments = properties.filter((p) => {
    const matchCategory = p.category === 'apartment';
    const matchStatus = pageFilters.apartmentStatus === 'all' || p.status === pageFilters.apartmentStatus;
    return matchCategory && matchStatus;
  });
  renderGrid('apartments-grid', apartments);

  const lots = properties.filter((p) => {
    const matchCategory = p.category === 'lot';
    const matchStatus = pageFilters.lotStatus === 'all' || p.status === pageFilters.lotStatus;
    return matchCategory && matchStatus;
  });
  renderGrid('lots-grid', lots);
}

// =========================================================
// MODAL CONTROLS
// =========================================================
function openModal(property) {
  selectedProperty = property;

  const modal = document.getElementById('property-modal');
  const modalImg = document.getElementById('modal-image');
  const badge = document.getElementById('modal-badge');

  modalImg.src = property.image;
  modalImg.alt = property.title;
  modalImg.onerror = () => {
    modalImg.src = FALLBACK_SVG;
  };

  badge.textContent = property.status;
  badge.className = property.status === 'For Rent' ? 'badge rent' : 'badge';

  document.getElementById('modal-category').textContent = property.subtype;
  document.getElementById('modal-title').textContent = property.title;
  document.getElementById('modal-price').textContent = property.price;
  document.getElementById('modal-location').textContent = property.location;
  document.getElementById('modal-specs').textContent = property.specs;
  document.getElementById('modal-description').textContent = property.description;
  document.getElementById('modal-contact').textContent = property.contact;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('property-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

// =========================================================
// INITIALIZE EVENTS
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  // Hero image fallback
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    heroImg.addEventListener('error', () => {
      heroImg.src = FALLBACK_SVG;
    });
  }

  // Initial renders
  renderGrid('home-property-grid', properties.filter((p) => p.featured));
  renderAllSubpages();

  // Page navigation clicks
  document.querySelectorAll('[data-page]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      navigateTo(link.dataset.page);
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Browse button smooth scroll
  document.getElementById('browse-btn').addEventListener('click', () => {
    document.getElementById('featured-section').scrollIntoView({ behavior: 'smooth' });
  });

  // Hero search form
  const searchForm = document.getElementById('hero-search-form');
  const resetBtn = document.getElementById('reset-home-filters');
  const homeHeading = document.getElementById('home-grid-heading');

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const type = document.getElementById('filter-type').value;
    const status = document.getElementById('filter-status').value;
    const location = document.getElementById('filter-location').value;

    const filtered = properties.filter((p) => {
      const matchType = type === 'all' || p.category === type;
      const matchStatus = status === 'all' || p.status === status;
      const matchLoc = location === 'all' || p.barangay.toLowerCase() === location.toLowerCase();
      return matchType && matchStatus && matchLoc;
    });

    homeHeading.textContent = `Search results (${filtered.length})`;
    resetBtn.classList.remove('hidden');
    renderGrid('home-property-grid', filtered);
    document.getElementById('featured-section').scrollIntoView({ behavior: 'smooth' });
  });

  resetBtn.addEventListener('click', () => {
    searchForm.reset();
    homeHeading.textContent = 'Featured properties';
    resetBtn.classList.add('hidden');
    renderGrid('home-property-grid', properties.filter((p) => p.featured));
  });

  // Subpage filter pills
  document.querySelectorAll('.pill-group').forEach((group) => {
    const groupName = group.dataset.filterGroup;

    group.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        group.querySelectorAll('.filter-pill').forEach((btn) => btn.classList.remove('active'));
        pill.classList.add('active');

        const value = pill.dataset.value;
        if (groupName === 'house-subtype') pageFilters.houseSubtype = value;
        if (groupName === 'house-status') pageFilters.houseStatus = value;
        if (groupName === 'apartment-status') pageFilters.apartmentStatus = value;
        if (groupName === 'lot-status') pageFilters.lotStatus = value;

        renderAllSubpages();
      });
    });
  });

  // Modal events
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });

  document.getElementById('modal-inquire-btn').addEventListener('click', () => {
    if (selectedProperty) {
      document.getElementById('inquiry-property').value = `${selectedProperty.title} (${selectedProperty.location})`;
    }
    closeModal();
    navigateTo('contact');
  });

  // Contact form submission
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('inquiry-name').value.trim();
    formFeedback.textContent = `Thank you, ${name}! Your inquiry has been received. We will contact you soon.`;
    formFeedback.classList.remove('hidden');
    contactForm.reset();
  });
});
