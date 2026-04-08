document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('search-btn');
    const compareSection = document.getElementById('compare');
    const comparisonGrid = document.getElementById('comparison-grid');
    const catButtons = document.querySelectorAll('.cat-btn');
    const pickupInput = document.getElementById('pickup');
    const dropoffInput = document.getElementById('dropoff');
    const pickupSuggestions = document.getElementById('pickup-suggestions');
    const dropoffSuggestions = document.getElementById('dropoff-suggestions');
    
    let currentCategory = 'bike';

    // Mock Location Data
    const popularPlaces = [
        "Indiranagar, Bangalore",
        "Whitefield, Bangalore",
        "Koramangala, Bangalore",
        "MG Road, Bangalore",
        "Kempegowda International Airport",
        "HSR Layout, Bangalore",
        "Jayanagar, Bangalore",
        "Electronic City, Bangalore",
        "BTM Layout, Bangalore",
        "Manyata Tech Park, Bangalore"
    ];

    // --- Suggestion Logic ---
    const showSuggestions = (input, dropdown) => {
        const val = input.value.toLowerCase();
        dropdown.innerHTML = '';
        
        if (!val) {
            dropdown.classList.add('hidden');
            return;
        }

        const filtered = popularPlaces.filter(p => p.toLowerCase().includes(val));
        
        if (filtered.length > 0) {
            filtered.forEach(place => {
                const item = document.createElement('div');
                item.className = 'suggestion-item';
                item.innerHTML = `
                    <span class="icon">📍</span>
                    <span class="text">${place}</span>
                `;
                item.onclick = () => {
                    input.value = place;
                    dropdown.classList.add('hidden');
                };
                dropdown.appendChild(item);
            });
            dropdown.classList.remove('hidden');
        } else {
            dropdown.classList.add('hidden');
        }
    };

    pickupInput.addEventListener('input', () => showSuggestions(pickupInput, pickupSuggestions));
    dropoffInput.addEventListener('input', () => showSuggestions(dropoffInput, dropoffSuggestions));

    // Hide dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#pickup-container')) pickupSuggestions.classList.add('hidden');
        if (!e.target.closest('#dropoff-container')) dropoffSuggestions.classList.add('hidden');
    });

    // --- Category Selection ---
    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            catButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.type;
        });
    });

    const providers = [
        { name: 'Uber', icon: '🚙', color: '#000000', deepLink: 'uber://' },
        { name: 'Ola', icon: '🚕', color: '#00D21D', deepLink: 'olacabs://' },
        { name: 'Rapido', icon: '🏍️', color: '#FFDD00', deepLink: 'rapido://' },
        { name: 'Bharat Taxi', icon: '🇮🇳', color: '#FF9933', deepLink: 'https://www.bharattaxi.com' }
    ];

    // --- Search Simulation ---
    const simulateSearch = () => {
        if (!pickupInput.value || !dropoffInput.value) {
            alert("Please enter both pickup and drop-off locations.");
            return;
        }

        compareSection.classList.remove('hidden');
        window.scrollTo({ top: compareSection.offsetTop - 100, behavior: 'smooth' });
        
        comparisonGrid.innerHTML = `
            <div class="loading-state">
                <div class="spinner"></div>
                <p>Analyzing traffic and calculating fastest routes...</p>
            </div>
        `;

        setTimeout(renderResults, 1200);
    };

    const bookRide = (name, fare) => {
        const confirmBooking = confirm(`Confirm booking ${name} for ₹${fare}?\n\nYou will be redirected to the ${name} app.`);
        if (confirmBooking) {
            console.log(`Redirecting to ${name}...`);
            // In a real app, this would be: window.location.href = deepLink;
            alert(`Redirecting to ${name} app...\nBooking ID: RC-${Math.floor(Math.random()*10000)}\nFare Fixed at: ₹${fare}`);
        }
    };

    const renderResults = () => {
        const results = providers.map(p => {
            let baseFare = currentCategory === 'bike' ? 30 : currentCategory === 'auto' ? 60 : 180;
            let fare = baseFare + Math.floor(Math.random() * 60);
            let eta = 2 + Math.floor(Math.random() * 8);
            return { ...p, fare, eta };
        });

        const cheapest = [...results].sort((a, b) => a.fare - b.fare)[0];
        const fastest = [...results].sort((a, b) => a.eta - b.eta)[0];

        comparisonGrid.innerHTML = results.map(res => `
            <div class="provider-card">
                ${res.name === fastest.name ? '<span class="status-badge status-fastest">Fastest</span>' : ''}
                ${res.name === cheapest.name ? '<span class="status-badge status-cheapest">Cheapest</span>' : ''}
                
                <div class="card-top">
                    <div class="provider-name">${res.name}</div>
                    <div class="provider-logo" style="background: ${res.color}22">${res.icon}</div>
                </div>

                <div class="fare-amount">₹${res.fare}<span> / est.</span></div>
                
                <div class="eta">
                    <span>⏱️</span>
                    <span>Arriving in ${res.eta} mins</span>
                </div>

                <div class="eta">
                    <span>⏳</span>
                    <span>Trip: 18-24 mins</span>
                </div>

                <button class="book-btn" onclick="handleBooking('${res.name}', ${res.fare})">Book Now</button>
            </div>
        `).join('');
    };

    // Global handler for dynamically created buttons
    window.handleBooking = bookRide;

    searchBtn.addEventListener('click', simulateSearch);

    // --- Header Nav & Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Entrance Animation
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        heroContent.style.transition = 'all 1s cubic-bezier(0.23, 1, 0.32, 1)';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 100);
});
