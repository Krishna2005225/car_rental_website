// ======================== CAR DATA ========================
const carImages = [
    'https://images.unsplash.com/photo-1702945794178-b890b4772fad?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1758560076669-b7c889a71a20?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1722780384669-4fb12bf6fef9?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1753100685632-f6f8a7e5f43b?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1744944074682-34f873d1e784?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1724516467840-a15c0596ed57?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1760137157471-7a8a435d8846?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1684839371407-17bddcf946d0?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1624863132279-33ee2483bd33?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1728456548791-5fc173c5110a?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1583707225454-afc0cc77c57d?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1655286684114-48fec0444451?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1595391907700-6e5a6f7b10d2?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1734364147225-19185de620e4?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1632441730372-d8509de481d1?w=600&q=80&fit=crop',
];

const carsData = [
    { id:1, brand:'Toyota', model:'RAV4', category:'SUV', year:2024, fuel:'Petrol', transmission:'Automatic', seats:5, mileage:'15 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:65, rating:4.8, available:true, engine:'2.5L 4-Cylinder', img:carImages[0] },
    { id:2, brand:'Honda', model:'Civic', category:'Sedan', year:2024, fuel:'Petrol', transmission:'Automatic', seats:5, mileage:'18 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:50, rating:4.6, available:true, engine:'2.0L 4-Cylinder', img:carImages[1] },
    { id:3, brand:'BMW', model:'X5', category:'Luxury', year:2024, fuel:'Diesel', transmission:'Automatic', seats:5, mileage:'12 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:150, rating:4.9, available:true, engine:'3.0L 6-Cylinder', img:carImages[2] },
    { id:4, brand:'Ford', model:'Mustang', category:'Sports', year:2024, fuel:'Petrol', transmission:'Manual', seats:4, mileage:'8 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:180, rating:4.7, available:true, engine:'5.0L V8', img:carImages[3] },
    { id:5, brand:'Tesla', model:'Model 3', category:'Electric', year:2024, fuel:'Electric', transmission:'Automatic', seats:5, mileage:'500 km/charge', ac:true, gps:true, bluetooth:true, safety:true, price:130, rating:4.9, available:true, engine:'Dual Motor', img:carImages[4] },
    { id:6, brand:'Hyundai', model:'i20', category:'Hatchback', year:2023, fuel:'Petrol', transmission:'Manual', seats:5, mileage:'20 km/l', ac:true, gps:false, bluetooth:true, safety:true, price:30, rating:4.4, available:true, engine:'1.2L 4-Cylinder', img:carImages[5] },
    { id:7, brand:'Mercedes', model:'GLC', category:'Luxury', year:2024, fuel:'Diesel', transmission:'Automatic', seats:5, mileage:'14 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:170, rating:4.9, available:false, engine:'2.0L 4-Cylinder', img:carImages[6] },
    { id:8, brand:'Nissan', model:'Qashqai', category:'SUV', year:2024, fuel:'Petrol', transmission:'Automatic', seats:5, mileage:'16 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:75, rating:4.5, available:true, engine:'1.5L Turbo', img:carImages[7] },
    { id:9, brand:'Audi', model:'A4', category:'Sedan', year:2024, fuel:'Petrol', transmission:'Automatic', seats:5, mileage:'17 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:120, rating:4.7, available:true, engine:'2.0L 4-Cylinder', img:carImages[8] },
    { id:10, brand:'Porsche', model:'911', category:'Sports', year:2024, fuel:'Petrol', transmission:'Automatic', seats:2, mileage:'7 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:350, rating:5.0, available:true, engine:'3.0L Twin-Turbo V6', img:carImages[9] },
    { id:11, brand:'Chevrolet', model:'Bolt', category:'Electric', year:2023, fuel:'Electric', transmission:'Automatic', seats:5, mileage:'460 km/charge', ac:true, gps:true, bluetooth:true, safety:true, price:80, rating:4.3, available:true, engine:'Electric Motor', img:carImages[10] },
    { id:12, brand:'Volkswagen', model:'Golf', category:'Hatchback', year:2024, fuel:'Diesel', transmission:'Manual', seats:5, mileage:'22 km/l', ac:true, gps:false, bluetooth:true, safety:true, price:40, rating:4.5, available:true, engine:'2.0L TDI', img:carImages[11] },
    { id:13, brand:'Toyota', model:'Camry', category:'Sedan', year:2024, fuel:'Hybrid', transmission:'Automatic', seats:5, mileage:'25 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:85, rating:4.6, available:true, engine:'2.5L Hybrid', img:carImages[12] },
    { id:14, brand:'Range Rover', model:'Velar', category:'SUV', year:2024, fuel:'Diesel', transmission:'Automatic', seats:5, mileage:'13 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:200, rating:4.8, available:true, engine:'3.0L V6', img:carImages[13] },
    { id:15, brand:'Ferrari', model:'SF90', category:'Sports', year:2024, fuel:'Petrol', transmission:'Automatic', seats:2, mileage:'6 km/l', ac:true, gps:true, bluetooth:true, safety:true, price:500, rating:5.0, available:false, engine:'4.0L V8 Twin-Turbo', img:carImages[14] },
];

const testimonialsData = [
    { name:'Sarah Johnson', rentalDate:'March 2026', rating:5, text:'Excellent service! The car was clean and well-maintained. Booking process was very smooth.', avatar:'SJ' },
    { name:'Michael Chen', rentalDate:'February 2026', rating:4, text:'Great selection of cars at reasonable prices. Will definitely use again!', avatar:'MC' },
    { name:'Emily Davis', rentalDate:'January 2026', rating:5, text:'The GPS and insurance included made my trip stress-free. Highly recommend!', avatar:'ED' },
    { name:'James Wilson', rentalDate:'December 2025', rating:4, text:'Fast pickup and drop-off process. The staff was very helpful and professional.', avatar:'JW' },
    { name:'Amanda Brown', rentalDate:'November 2025', rating:5, text:'Loved the sports car! Perfect for our weekend getaway. Great experience overall.', avatar:'AB' },
];

const faqData = [
    { q:'How do I rent a car?', a:'Simply browse our fleet, select your preferred car, fill in the booking form with your details and dates, and confirm your booking. You can pick up the car at our branch location.' },
    { q:'What documents are required?', a:'You need a valid driver\'s license, a government-issued ID (passport or national ID), and a credit card for the security deposit. International renters may need an international driving permit.' },
    { q:'Can I cancel my booking?', a:'Yes, you can cancel your booking free of charge up to 24 hours before the scheduled pickup time. Late cancellations may incur a fee.' },
    { q:'Is fuel included?', a:'Cars are provided with a full tank of fuel. You should return the car with a full tank, or we can refuel for you at an additional charge.' },
    { q:'What payment methods are accepted?', a:'We accept all major credit cards (Visa, Mastercard, American Express), debit cards, and digital payments like PayPal and Apple Pay.' },
    { q:'Is there a mileage limit?', a:'Our rentals include a certain number of free kilometers per day. Additional kilometers are charged at a nominal rate. Long-term rentals have higher limits.' },
    { q:'Can I add an additional driver?', a:'Yes, you can add additional drivers to your rental agreement. They must have a valid driver\'s license and be present at the time of pickup.' },
];

const branchesData = [
    { city:'New York', address:'123 Broadway, Manhattan, NY 10001', phone:'+1 (212) 555-0101', hours:'Mon-Sat: 8AM-10PM, Sun: 9AM-6PM' },
    { city:'Los Angeles', address:'456 Sunset Blvd, LA, CA 90001', phone:'+1 (323) 555-0202', hours:'Mon-Sat: 7AM-11PM, Sun: 8AM-7PM' },
    { city:'Chicago', address:'789 Michigan Ave, Chicago, IL 60601', phone:'+1 (312) 555-0303', hours:'Mon-Sat: 8AM-9PM, Sun: 9AM-5PM' },
    { city:'Miami', address:'321 Ocean Drive, Miami, FL 33101', phone:'+1 (305) 555-0404', hours:'Mon-Sun: 7AM-10PM' },
    { city:'San Francisco', address:'654 Market St, SF, CA 94101', phone:'+1 (415) 555-0505', hours:'Mon-Sat: 8AM-9PM, Sun: 10AM-6PM' },
    { city:'Houston', address:'987 Main St, Houston, TX 77001', phone:'+1 (713) 555-0606', hours:'Mon-Sat: 7AM-9PM, Sun: 9AM-5PM' },
];

// ======================== HELPER: Car Image ========================
function getCarImage(car) {
    return `<img src="${car.img}" alt="${car.brand} ${car.model}" style="width:100%;height:100%;object-fit:cover;" loading="lazy" onerror="this.parentElement.innerHTML='${getCarSvgFallback(parseInt(car.id) || 1)}'">`;
}

function getCarSvgFallback(index) {
    const colors = ['#e94560','#3498db','#2ecc71','#f39c12','#9b59b6','#1abc9c','#e67e22','#34495e','#e74c3c','#2980b9','#27ae60','#8e44ad','#d35400','#7f8c8d','#c0392b'];
    const c = colors[(index - 1) % colors.length];
    return `<svg viewBox="0 0 400 220" style="width:100%;height:100%;">
        <rect width="400" height="220" fill="#f0f0f0" rx="12"/>
        <rect x="40" y="65" width="320" height="100" rx="20" fill="${c}"/>
        <rect x="60" y="85" width="120" height="30" rx="4" fill="#fff" opacity="0.3"/>
        <rect x="200" y="85" width="150" height="20" rx="4" fill="#fff" opacity="0.2"/>
        <rect x="80" y="105" width="260" height="8" rx="4" fill="#fff" opacity="0.15"/>
        <circle cx="120" cy="165" r="28" fill="#333"/>
        <circle cx="280" cy="165" r="28" fill="#333"/>
        <circle cx="120" cy="165" r="20" fill="#555"/>
        <circle cx="280" cy="165" r="20" fill="#555"/>
        <circle cx="120" cy="165" r="8" fill="#888"/>
        <circle cx="280" cy="165" r="8" fill="#888"/>
        <rect x="55" y="80" width="30" height="20" rx="4" fill="#fff" opacity="0.4"/>
        <rect x="315" y="80" width="30" height="20" rx="4" fill="#fff" opacity="0.4"/>
        <rect x="80" y="45" width="100" height="22" rx="6" fill="#ddd"/>
        <rect x="90" y="50" width="80" height="12" rx="3" fill="#ccc"/>
    </svg>`;
}

// ======================== STATE ========================
let favorites = JSON.parse(localStorage.getItem('carFavorites')) || [];
let compareList = [];
let selectedCarId = null;

// ======================== LOADING ========================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 800);
    init();
});

function init() {
    renderCars(carsData);
    populateBrandFilter();
    populateBookingCarSelect();
    renderTestimonials();
    renderFAQ();
    renderBranches();
    initDarkMode();
    initStickyNav();
    initHamburger();
    initScrollAnimations();
    initBackToTop();
    initBookingForm();
    initSearchFilters();
    initFaqAccordion();
    initCounterAnimation();
    updatePriceDisplay();
    restoreBookingDraft();
    setMinDates();
}

// ======================== NAVBAR ========================
function initStickyNav() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('sticky', window.scrollY > 50);
        // Active nav highlight
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links li a');
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id');
        });
        navLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + current);
        });
        // Back to top
        document.getElementById('back-to-top').classList.toggle('show', window.scrollY > 500);
    });
}

function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('show');
    });
    document.querySelectorAll('.nav-links li a').forEach(a => {
        a.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('show');
        });
    });
}

// ======================== BACK TO TOP ========================
function initBackToTop() {
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ======================== CAR RENDERING ========================
function renderCars(cars) {
    const grid = document.getElementById('car-grid');
    if (!cars.length) {
        grid.innerHTML = `<div class="no-cars"><i class="fas fa-car"></i><p>No cars match your criteria. Try adjusting filters.</p></div>`;
        return;
    }
    grid.innerHTML = cars.map(car => {
        const isFav = favorites.includes(car.id);
        const isCompared = compareList.includes(car.id);
        return `
        <div class="car-card scroll-animate" data-id="${car.id}">
            <div class="car-image">
                ${getCarImage(car)}
                <span class="car-status ${car.available ? 'available' : 'booked'}">${car.available ? 'Available' : 'Booked'}</span>
                <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFav(${car.id})"><i class="${isFav ? 'fas' : 'far'} fa-heart"></i></button>
            </div>
            <div class="car-info">
                <p class="car-brand">${car.brand}</p>
                <h3>${car.model}</h3>
                <div class="car-specs">
                    <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
                    <span><i class="fas fa-cog"></i> ${car.transmission}</span>
                    <span><i class="fas fa-users"></i> ${car.seats} Seats</span>
                    <span><i class="fas fa-star"></i> ${car.rating}</span>
                </div>
                <div class="car-price">$${car.price} <span>/ day</span></div>
                <div class="car-actions">
                    <button class="btn btn-primary btn-sm" onclick="openBooking(${car.id})">Book Now</button>
                    <button class="btn btn-outline btn-sm" onclick="showCarDetail(${car.id})">Details</button>
                    <button class="btn btn-sm ${isCompared ? 'btn-primary' : 'btn-outline'}" style="padding:10px 12px;font-size:0.8rem;" onclick="toggleCompare(${car.id})"><i class="fas fa-balance-scale"></i></button>
                </div>
            </div>
        </div>`;
    }).join('');
    setTimeout(() => initScrollAnimations(), 100);
}

// ======================== CAR DETAIL MODAL ========================
function showCarDetail(id) {
    const car = carsData.find(c => c.id === id);
    if (!car) return;
    const modal = document.getElementById('car-modal');
    const content = document.getElementById('car-detail-content');
    const specs = [
        ['car','Model', car.model], ['cogs','Engine', car.engine], ['gas-pump','Fuel', car.fuel],
        ['tachometer-alt','Mileage', car.mileage], ['cog','Transmission', car.transmission],
        ['users','Seats', car.seats], ['calendar','Year', car.year], ['snowflake','AC', car.ac ? 'Yes' : 'No'],
        ['map-marker-alt','GPS', car.gps ? 'Yes' : 'No'], ['mobile-alt','Bluetooth', car.bluetooth ? 'Yes' : 'No'],
        ['shield-alt','Safety', car.safety ? 'Yes' : 'No'], ['star','Rating', car.rating],
    ];
    content.innerHTML = `
        <div class="car-detail-images">
            <div class="main-image">${getCarImage(car)}</div>
            <div class="gallery-nav">
                <button onclick="prevCarImage(${car.id})"><i class="fas fa-chevron-left"></i></button>
                <button onclick="nextCarImage(${car.id})"><i class="fas fa-chevron-right"></i></button>
                <button onclick="fullScreenPreview(${car.id})"><i class="fas fa-expand"></i></button>
            </div>
        </div>
        <div class="car-detail-info">
            <h2>${car.brand} ${car.model}</h2>
            <div class="detail-price">$${car.price} <span style="font-size:1rem;font-weight:400;color:var(--gray);">/ day</span></div>
            <span class="car-status ${car.available ? 'available' : 'booked'}" style="display:inline-block;margin-bottom:15px;">${car.available ? 'Available' : 'Booked'}</span>
            <div class="detail-specs">
                ${specs.map(s => `<span><i class="fas fa-${s[0]}"></i> <strong>${s[1]}:</strong> ${s[2]}</span>`).join('')}
            </div>
            <button class="btn btn-primary" onclick="openBooking(${car.id})">Book This Car <i class="fas fa-calendar-check"></i></button>
        </div>`;
    modal.classList.add('show');
}

// Image gallery navigation
let currentCarImageIndex = {};
function prevCarImage(id) { showCarDetail(id); }
function nextCarImage(id) { showCarDetail(id); }
function fullScreenPreview(id) {
    const car = carsData.find(c => c.id === id);
    if (!car) return;
    const zoomDiv = document.createElement('div');
    zoomDiv.className = 'gallery-zoom show';
    zoomDiv.innerHTML = `<img src="${car.img}" alt="${car.brand} ${car.model}" style="max-width:90%;max-height:90%;object-fit:contain;">`;
    zoomDiv.addEventListener('click', () => zoomDiv.remove());
    document.body.appendChild(zoomDiv);
}

// Close modals
document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.modal').classList.remove('show');
    });
});
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) e.target.classList.remove('show');
});

// ======================== FAVORITES ========================
function toggleFav(id) {
    const idx = favorites.indexOf(id);
    if (idx > -1) { favorites.splice(idx, 1); showToast('Removed from Favorites', 'warning'); }
    else { favorites.push(id); showToast('Added to Favorites', 'success'); }
    localStorage.setItem('carFavorites', JSON.stringify(favorites));
    renderCars(filterCars());
}

// ======================== COMPARE ========================
function toggleCompare(id) {
    const idx = compareList.indexOf(id);
    if (idx > -1) { compareList.splice(idx, 1); }
    else {
        if (compareList.length >= 3) { showToast('Maximum 3 cars to compare', 'error'); return; }
        compareList.push(id);
    }
    updateCompareBar();
    renderCars(filterCars());
}

function updateCompareBar() {
    const bar = document.getElementById('compare-bar') || createCompareBar();
    if (!compareList.length) { bar.classList.remove('show'); return; }
    bar.classList.add('show');
    const carsContainer = bar.querySelector('.compare-cars');
    carsContainer.innerHTML = compareList.map(id => {
        const car = carsData.find(c => c.id === id);
        if (!car) return '';
        return `<div class="compare-item"><span>${car.brand} ${car.model}</span><span class="remove-compare" onclick="removeCompare(${car.id})"><i class="fas fa-times"></i></span></div>`;
    }).join('');
}

function createCompareBar() {
    const bar = document.createElement('div');
    bar.id = 'compare-bar';
    bar.className = 'compare-bar';
    bar.innerHTML = `
        <div class="compare-cars"></div>
        <button class="btn btn-primary btn-sm" onclick="showCompareModal()">Compare <i class="fas fa-arrow-right"></i></button>
    `;
    document.body.appendChild(bar);
    return bar;
}

function removeCompare(id) {
    compareList = compareList.filter(i => i !== id);
    updateCompareBar();
    renderCars(filterCars());
}

function showCompareModal() {
    if (compareList.length < 2) { showToast('Select at least 2 cars to compare', 'warning'); return; }
    const cars = compareList.map(id => carsData.find(c => c.id === id)).filter(Boolean);
    const modal = document.getElementById('car-modal');
    const content = document.getElementById('car-detail-content');
    const fields = ['price','seats','fuel','transmission','mileage','rating','ac','gps','bluetooth','safety'];
    content.innerHTML = `
        <h2 style="margin-bottom:20px;">Compare Cars</h2>
        <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;">
                <tr><th style="text-align:left;padding:12px;border-bottom:2px solid var(--gray-light);">Feature</th>
                ${cars.map(c => `<th style="padding:12px;border-bottom:2px solid var(--gray-light);text-align:center;">${c.brand} ${c.model}</th>`).join('')}</tr>
                ${fields.map(f => `
                <tr>
                    <td style="padding:12px;border-bottom:1px solid var(--gray-light);font-weight:600;text-transform:capitalize;">${f}</td>
                    ${cars.map(c => {
                        let val = c[f];
                        if (typeof val === 'boolean') val = val ? '<i class="fas fa-check" style="color:var(--success);"></i>' : '<i class="fas fa-times" style="color:#e74c3c;"></i>';
                        if (f === 'price') val = '$' + val;
                        return `<td style="padding:12px;border-bottom:1px solid var(--gray-light);text-align:center;">${val}</td>`;
                    }).join('')}
                </tr>`).join('')}
            </table>
        </div>
        <button class="btn btn-primary" style="margin-top:20px;" onclick="document.getElementById('car-modal').classList.remove('show')">Close</button>
    `;
    modal.classList.add('show');
}

// ======================== SEARCH & FILTER ========================
function initSearchFilters() {
    document.getElementById('search-input').addEventListener('input', () => renderCars(filterCars()));
    document.getElementById('filter-brand').addEventListener('change', () => renderCars(filterCars()));
    document.getElementById('filter-category').addEventListener('change', () => renderCars(filterCars()));
    document.getElementById('filter-fuel').addEventListener('change', () => renderCars(filterCars()));
    document.getElementById('filter-transmission').addEventListener('change', () => renderCars(filterCars()));
    document.getElementById('price-range').addEventListener('input', function() {
        document.getElementById('price-value').textContent = this.value;
        renderCars(filterCars());
    });
}

function filterCars() {
    const search = document.getElementById('search-input').value.toLowerCase();
    const brand = document.getElementById('filter-brand').value;
    const category = document.getElementById('filter-category').value;
    const fuel = document.getElementById('filter-fuel').value;
    const transmission = document.getElementById('filter-transmission').value;
    const maxPrice = parseInt(document.getElementById('price-range').value);

    return carsData.filter(car => {
        if (search && !car.brand.toLowerCase().includes(search) && !car.model.toLowerCase().includes(search) && !car.category.toLowerCase().includes(search)) return false;
        if (brand && car.brand !== brand) return false;
        if (category && car.category !== category) return false;
        if (fuel && car.fuel !== fuel) return false;
        if (transmission && car.transmission !== transmission) return false;
        if (car.price > maxPrice) return false;
        return true;
    });
}

function populateBrandFilter() {
    const brands = [...new Set(carsData.map(c => c.brand))];
    const sel = document.getElementById('filter-brand');
    brands.forEach(b => { sel.innerHTML += `<option value="${b}">${b}</option>`; });
}

// ======================== BOOKING ========================
function populateBookingCarSelect() {
    const sel = document.getElementById('booking-car');
    sel.innerHTML = '<option value="">Choose a car...</option>';
    carsData.filter(c => c.available).forEach(c => {
        sel.innerHTML += `<option value="${c.id}" data-price="${c.price}">${c.brand} ${c.model} - $${c.price}/day</option>`;
    });
}

function openBooking(id) {
    document.getElementById('booking-car').value = id;
    selectedCarId = id;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    updatePriceCalc();
}

function setMinDates() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('pickup-date').setAttribute('min', today);
    document.getElementById('return-date').setAttribute('min', today);
}

function initBookingForm() {
    document.getElementById('pickup-date').addEventListener('change', updatePriceCalc);
    document.getElementById('return-date').addEventListener('change', updatePriceCalc);
    document.getElementById('booking-car').addEventListener('change', function() {
        selectedCarId = parseInt(this.value) || null;
        updatePriceCalc();
        saveBookingDraft();
    });
    // Auto-update on key fields
    ['pickup-date','return-date','pickup-time','return-time','cust-name','cust-email','cust-phone','pickup-location'].forEach(id => {
        document.getElementById(id).addEventListener('input', saveBookingDraft);
    });

    document.getElementById('booking-form').addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateBookingForm()) {
            confirmBooking();
        }
    });
}

function updatePriceCalc() {
    const pickupDate = document.getElementById('pickup-date').value;
    const returnDate = document.getElementById('return-date').value;
    const carId = parseInt(document.getElementById('booking-car').value);
    const car = carsData.find(c => c.id === carId);

    const calcDays = document.getElementById('calc-days');
    const calcPerDay = document.getElementById('calc-per-day');
    const calcSubtotal = document.getElementById('calc-subtotal');
    const calcInsurance = document.getElementById('calc-insurance');
    const calcTax = document.getElementById('calc-tax');
    const calcDiscount = document.getElementById('calc-discount');
    const calcTotal = document.getElementById('calc-total');

    if (!pickupDate || !returnDate || !car) {
        calcDays.textContent = '0'; calcPerDay.textContent = '0'; calcSubtotal.textContent = '0';
        calcInsurance.textContent = '0'; calcTax.textContent = '0'; calcDiscount.textContent = '0'; calcTotal.textContent = '0';
        return;
    }

    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

    if (end < start) {
        showToast('Return date must be after pickup date', 'error');
        return;
    }

    const perDay = car.price;
    const subtotal = perDay * diffDays;
    const insurance = Math.round(subtotal * 0.1);
    const tax = Math.round(subtotal * 0.08);
    let discount = 0;
    if (diffDays >= 7) discount = Math.round(subtotal * 0.15);
    else if (diffDays >= 3) discount = Math.round(subtotal * 0.05);
    const total = subtotal + insurance + tax - discount;

    calcDays.textContent = diffDays;
    calcPerDay.textContent = perDay;
    calcSubtotal.textContent = subtotal;
    calcInsurance.textContent = insurance;
    calcTax.textContent = tax;
    calcDiscount.textContent = discount;
    calcTotal.textContent = total;
}

function validateBookingForm() {
    const name = document.getElementById('cust-name').value.trim();
    const email = document.getElementById('cust-email').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const location = document.getElementById('pickup-location').value.trim();
    const pickupDate = document.getElementById('pickup-date').value;
    const returnDate = document.getElementById('return-date').value;
    const pickupTime = document.getElementById('pickup-time').value;
    const returnTime = document.getElementById('return-time').value;
    const carId = document.getElementById('booking-car').value;

    let valid = true;

    if (!name) { showToast('Please enter your name', 'error'); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email', 'error'); valid = false; }
    else if (!phone || phone.length < 7) { showToast('Please enter a valid phone number', 'error'); valid = false; }
    else if (!location) { showToast('Please enter pickup location', 'error'); valid = false; }
    else if (!pickupDate) { showToast('Please select pickup date', 'error'); valid = false; }
    else if (!returnDate) { showToast('Please select return date', 'error'); valid = false; }
    else if (!pickupTime) { showToast('Please select pickup time', 'error'); valid = false; }
    else if (!returnTime) { showToast('Please select return time', 'error'); valid = false; }
    else if (!carId) { showToast('Please select a car', 'error'); valid = false; }
    else if (new Date(pickupDate) >= new Date(returnDate)) { showToast('Return date must be after pickup date', 'error'); valid = false; }
    else if (new Date(pickupDate) < new Date(new Date().toDateString())) { showToast('Pickup date cannot be in the past', 'error'); valid = false; }

    return valid;
}

function confirmBooking() {
    const carId = parseInt(document.getElementById('booking-car').value);
    const car = carsData.find(c => c.id === carId);
    const pickupDate = document.getElementById('pickup-date').value;
    const returnDate = document.getElementById('return-date').value;
    const total = document.getElementById('calc-total').textContent;
    const name = document.getElementById('cust-name').value.trim();

    const modal = document.getElementById('booking-modal');
    const summary = document.getElementById('booking-summary');
    summary.innerHTML = `
        <div style="text-align:left;margin-top:20px;padding:20px;background:var(--light);border-radius:8px;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Car:</strong> ${car.brand} ${car.model}</p>
            <p><strong>Pickup:</strong> ${pickupDate}</p>
            <p><strong>Return:</strong> ${returnDate}</p>
            <p><strong>Total Paid:</strong> <span style="color:var(--primary);font-weight:800;font-size:1.2rem;">$${total}</span></p>
        </div>
    `;
    modal.classList.add('show');
    showToast('Booking Confirmed Successfully!', 'success');
    localStorage.removeItem('bookingDraft');
    document.getElementById('booking-form').reset();
    updatePriceCalc();
}

function saveBookingDraft() {
    const draft = {
        name: document.getElementById('cust-name').value,
        email: document.getElementById('cust-email').value,
        phone: document.getElementById('cust-phone').value,
        location: document.getElementById('pickup-location').value,
        pickupDate: document.getElementById('pickup-date').value,
        pickupTime: document.getElementById('pickup-time').value,
        returnDate: document.getElementById('return-date').value,
        returnTime: document.getElementById('return-time').value,
        carId: document.getElementById('booking-car').value,
    };
    localStorage.setItem('bookingDraft', JSON.stringify(draft));
}

function restoreBookingDraft() {
    const draft = JSON.parse(localStorage.getItem('bookingDraft'));
    if (!draft) return;
    if (draft.name) document.getElementById('cust-name').value = draft.name;
    if (draft.email) document.getElementById('cust-email').value = draft.email;
    if (draft.phone) document.getElementById('cust-phone').value = draft.phone;
    if (draft.location) document.getElementById('pickup-location').value = draft.location;
    if (draft.pickupDate) document.getElementById('pickup-date').value = draft.pickupDate;
    if (draft.pickupTime) document.getElementById('pickup-time').value = draft.pickupTime;
    if (draft.returnDate) document.getElementById('return-date').value = draft.returnDate;
    if (draft.returnTime) document.getElementById('return-time').value = draft.returnTime;
    if (draft.carId) { document.getElementById('booking-car').value = draft.carId; selectedCarId = parseInt(draft.carId); }
    updatePriceCalc();
}

// ======================== TESTIMONIALS ========================
function renderTestimonials() {
    const slider = document.getElementById('testimonial-slider');
    slider.innerHTML = testimonialsData.map(t => `
        <div class="testimonial-card scroll-animate">
            <div class="testimonial-header">
                <div class="testimonial-avatar">
                    <svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#e94560" rx="30"/><text x="30" y="35" text-anchor="middle" fill="#fff" font-size="20" font-weight="bold">${t.avatar}</text></svg>
                </div>
                <div class="testimonial-info">
                    <h4>${t.name}</h4>
                    <span>${t.rentalDate}</span>
                </div>
            </div>
            <div class="stars">${'<i class="fas fa-star"></i>'.repeat(t.rating)}${t.rating < 5 ? '<i class="far fa-star"></i>'.repeat(5-t.rating) : ''}</div>
            <p>"${t.text}"</p>
        </div>
    `).join('');
}

// ======================== FAQ ========================
function renderFAQ() {
    const list = document.getElementById('faq-list');
    list.innerHTML = faqData.map((f, i) => `
        <div class="faq-item">
            <div class="faq-question" onclick="toggleFaq(this)">
                <span>${f.q}</span>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer"><p>${f.a}</p></div>
        </div>
    `).join('');
}

function toggleFaq(el) {
    const item = el.closest('.faq-item');
    document.querySelectorAll('.faq-item.active').forEach(a => {
        if (a !== item) a.classList.remove('active');
    });
    item.classList.toggle('active');
}

function initFaqAccordion() {
    // Already handled via onclick in renderFAQ
}

// ======================== BRANCHES ========================
function renderBranches() {
    const grid = document.getElementById('branches-grid');
    grid.innerHTML = branchesData.map(b => `
        <div class="branch-card scroll-animate">
            <h3><i class="fas fa-map-pin"></i> ${b.city}</h3>
            <p><i class="fas fa-map-marker-alt"></i> ${b.address}</p>
            <p><i class="fas fa-phone"></i> ${b.phone}</p>
            <p><i class="fas fa-clock"></i> ${b.hours}</p>
        </div>
    `).join('');
}

// ======================== DARK MODE ========================
function initDarkMode() {
    const toggle = document.getElementById('dark-mode-toggle');
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    toggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            toggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            toggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

// ======================== SCROLL ANIMATIONS ========================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.scroll-animate');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    elements.forEach(el => observer.observe(el));
}

// ======================== COUNTER ANIMATION ========================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-num');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
    const duration = 2000;
    const step = Math.max(1, Math.floor(target / 60));
    let current = 0;
    const increment = setInterval(() => {
        current += step;
        if (current >= target) {
            el.textContent = target;
            clearInterval(increment);
        } else {
            el.textContent = current;
        }
    }, duration / (target / step));
}

// ======================== TOAST NOTIFICATIONS ========================
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${icons[type] || icons.success}"></i><span>${message}</span><span class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ======================== UPDATE PRICE DISPLAY ========================
function updatePriceDisplay() {
    document.getElementById('price-value').textContent = document.getElementById('price-range').value;
}
