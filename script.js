// Heritage sites data with coordinates for maps
const heritageSites = [
    {
        id: 1,
        name: "Ancient Grand Temple",
        district: "central",
        religion: "buddhist",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        description: "A magnificent temple complex dating back to the 8th century, known for its intricate carvings and spiritual significance.",
        importance: "Represents the pinnacle of ancient architectural achievement and serves as an active center for spiritual practice. The temple has withstood numerous natural disasters and political changes, maintaining its spiritual significance for over twelve centuries.",
        history: "Built in 732 CE by King Rajendra I, this temple served as the royal chapel for the Chola dynasty. It features Dravidian architecture with influences from Southeast Asian styles due to maritime trade connections.",
        coordinates: "11.0745,76.9995" // Coimbatore coordinates
    },
    {
        id: 2,
        name: "Royal Fortress Palace",
        district: "northern",
        religion: "all",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        description: "A majestic fortress that once served as the seat of power for regional rulers, featuring impressive defensive structures.",
        importance: "Symbolizes the political history and military architecture of the region during the medieval period. The fortress demonstrates advanced engineering techniques for its time.",
        history: "Constructed between 1350-1400 CE, this fortress witnessed several battles and changed hands between various dynasties. It was abandoned in the 18th century after being damaged in a siege.",
        coordinates: "30.7333,76.7794" // Chandigarh coordinates
    },
    {
        id: 3,
        name: "Sacred River Ghats",
        district: "eastern",
        religion: "hindu",
        image: "https://images.unsplash.com/photo-1528164344705-47542687000d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        description: "Series of stepped stone embankments along the holy river, used for religious ceremonies and rituals for centuries.",
        importance: "Represents the living cultural traditions and spiritual practices connected to the sacred geography of the region. The ghats serve as a spiritual interface between humanity and the divine.",
        history: "The earliest ghats date back to the 5th century BCE, with continuous additions and renovations by various rulers and wealthy merchants. They represent one of the oldest continuously inhabited sacred spaces in the world.",
        coordinates: "25.3176,83.0058" // Varanasi ghats coordinates
    },
    {
        id: 4,
        name: "Ancient Jain Temple Complex",
        district: "southern",
        religion: "jain",
        image: "https://images.unsplash.com/photo-1604594849809-dfedbc827105?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        description: "An exquisite temple complex renowned for its marble craftsmanship and intricate detailing, dedicated to Jain Tirthankaras.",
        importance: "Exemplifies the principles of non-violence and spiritual purity central to Jain philosophy through its architectural beauty. The complex represents the zenith of Jain architectural achievement.",
        history: "Built between 950-1050 CE during the reign of the Western Ganga dynasty, this complex features over 100 individual temples. It was a major center of Jain learning and pilgrimage for centuries.",
        coordinates: "12.8610,77.5737" // Bangalore coordinates
    },
    {
        id: 5,
        name: "Colonial Cathedral",
        district: "central",
        religion: "christian",
        image: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        description: "A stunning example of colonial-era architecture with beautiful stained glass windows and Gothic elements.",
        importance: "Marks the historical presence of European influences and the spread of Christianity in the region. The cathedral represents cultural synthesis between European and local architectural traditions.",
        history: "Construction began in 1847 and took 12 years to complete. The cathedral survived the 1905 earthquake with minimal damage, becoming a symbol of resilience for the local Christian community.",
        coordinates: "22.5726,88.3639" // Kolkata coordinates
    },
    {
        id: 6,
        name: "Ancient Buddhist Monastery",
        district: "northern",
        religion: "buddhist",
        image: "https://images.unsplash.com/photo-1559521783-1d1599583485?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        description: "A serene monastery complex nestled in the mountains, housing ancient manuscripts and meditation halls.",
        importance: "Preserves the teachings and meditation practices of an ancient Buddhist tradition. The monastery served as a major center for Buddhist learning and philosophy dissemination across Asia.",
        history: "Founded in the 3rd century BCE by Emperor Ashoka's missionaries, this monastery expanded significantly during the Kushan period. It was abandoned in the 12th century and rediscovered in 1819.",
        coordinates: "32.2432,76.3262" // Dharamshala coordinates
    }
];

// DOM elements
const sitesContainer = document.getElementById('sites-container');
const districtFilters = document.querySelectorAll('#district-filters .filter-btn');
const religionFilters = document.querySelectorAll('#religion-filters .filter-btn');
const modal = document.getElementById('site-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

// Audio state management
let currentAudio = null;
let isPlaying = false;

// Initialize the site cards
function renderSites(sites) {
    sitesContainer.innerHTML = '';
    
    sites.forEach(site => {
        const siteCard = document.createElement('div');
        siteCard.className = 'site-card';
        siteCard.setAttribute('data-district', site.district);
        siteCard.setAttribute('data-religion', site.religion);
        
        siteCard.innerHTML = `
            <div class="card-img">
                <img src="${site.image}" alt="${site.name}">
            </div>
            <div class="card-content">
                <h3>${site.name}</h3>
                <div class="card-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${site.district.charAt(0).toUpperCase() + site.district.slice(1)} District</span>
                    <span><i class="fas fa-praying-hands"></i> ${site.religion.charAt(0).toUpperCase() + site.religion.slice(1)}</span>
                </div>
                <p>${site.description}</p>
                <div class="card-actions">
                    <button class="btn learn-more-btn" data-site="${site.id}">Learn More</button>
                    <button class="audio-btn" data-site="${site.id}">
                        <i class="fas fa-volume-up"></i>
                    </button>
                </div>
            </div>
        `;
        
        sitesContainer.appendChild(siteCard);
    });
    
    // Add event listeners to audio buttons
    document.querySelectorAll('.audio-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const siteId = this.getAttribute('data-site');
            toggleAudio(siteId, this);
        });
    });
    
    // Add event listeners to learn more buttons
    document.querySelectorAll('.learn-more-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const siteId = this.getAttribute('data-site');
            openModal(siteId);
        });
    });
}

// Audio toggle function
function toggleAudio(siteId, button) {
    const site = heritageSites.find(s => s.id == siteId);
    if (!site) return;
    
    // If clicking the same button that's currently playing, stop audio
    if (isPlaying && currentAudio && currentAudio.siteId == siteId) {
        stopAudio();
        button.classList.remove('playing');
        button.innerHTML = '<i class="fas fa-volume-up"></i>';
        return;
    }
    
    // Stop any currently playing audio
    if (isPlaying && currentAudio) {
        const previousButton = document.querySelector(`.audio-btn[data-site="${currentAudio.siteId}"]`);
        if (previousButton) {
            previousButton.classList.remove('playing');
            previousButton.innerHTML = '<i class="fas fa-volume-up"></i>';
        }
        stopAudio();
    }
    
    // Start new audio
    playAudioDescription(siteId);
    button.classList.add('playing');
    button.innerHTML = '<i class="fas fa-stop"></i>';
    currentAudio = { siteId: siteId, button: button };
}

// Stop audio function
function stopAudio() {
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
    isPlaying = false;
    currentAudio = null;
}

// Audio narration function
function playAudioDescription(siteId) {
    const site = heritageSites.find(s => s.id == siteId);
    if (!site) return;
    
    if ('speechSynthesis' in window) {
        const speech = new SpeechSynthesisUtterance();
        speech.text = `This is ${site.name}. ${site.description}. Its historical importance includes: ${site.importance}`;
        speech.volume = 1;
        speech.rate = 0.9;
        speech.pitch = 1;
        
        speech.onstart = function() {
            isPlaying = true;
        };
        
        speech.onend = function() {
            isPlaying = false;
            if (currentAudio && currentAudio.siteId == siteId) {
                const button = document.querySelector(`.audio-btn[data-site="${siteId}"]`);
                if (button) {
                    button.classList.remove('playing');
                    button.innerHTML = '<i class="fas fa-volume-up"></i>';
                }
                currentAudio = null;
            }
        };
        
        speech.onerror = function() {
            isPlaying = false;
            if (currentAudio && currentAudio.siteId == siteId) {
                const button = document.querySelector(`.audio-btn[data-site="${siteId}"]`);
                if (button) {
                    button.classList.remove('playing');
                    button.innerHTML = '<i class="fas fa-volume-up"></i>';
                }
                currentAudio = null;
            }
        };
        
        window.speechSynthesis.speak(speech);
    } else {
        alert(`Audio description for ${site.name}: ${site.description}. Historical importance: ${site.importance}`);
    }
}

// Modal functions
function openModal(siteId) {
    const site = heritageSites.find(s => s.id == siteId);
    if (!site) return;
    
    // Generate modal content
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${site.name}</h2>
            <div class="modal-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${site.district.charAt(0).toUpperCase() + site.district.slice(1)} District</span>
                <span><i class="fas fa-praying-hands"></i> ${site.religion.charAt(0).toUpperCase() + site.religion.slice(1)}</span>
            </div>
        </div>
        <div class="modal-body">
            <div class="modal-section">
                <h3>About This Site</h3>
                <p>${site.description}</p>
            </div>
            
            <div class="modal-section">
                <h3>Historical Significance</h3>
                <p>${site.importance}</p>
            </div>
            
            <div class="modal-section">
                <h3>History</h3>
                <p>${site.history}</p>
            </div>
            
            <div class="modal-section">
                <h3>Location</h3>
                <p>Find this heritage site on the map below:</p>
                <div class="map-container">
                    <iframe 
                        src="https://maps.google.com/maps?q=${site.coordinates}&z=15&output=embed" 
                        allowfullscreen>
                    </iframe>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="btn" onclick="toggleAudio(${site.id}, document.querySelector('.audio-btn[data-site=\"${site.id}\"]'))">
                    <i class="fas fa-volume-up"></i> Audio Guide
                </button>
                <button class="btn" onclick="window.open('https://maps.google.com/?q=${site.coordinates}', '_blank')">
                    <i class="fas fa-directions"></i> Get Directions
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal function
function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    // Stop audio when modal closes
    stopAudio();
}

// Event listeners for modal
closeModal.addEventListener('click', closeModalFunc);
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        closeModalFunc();
    }
});

// Filter functionality
function filterSites() {
    const activeDistrict = document.querySelector('#district-filters .filter-btn.active').getAttribute('data-filter');
    const activeReligion = document.querySelector('#religion-filters .filter-btn.active').getAttribute('data-filter');
    
    let filteredSites = heritageSites;
    
    if (activeDistrict !== 'all') {
        filteredSites = filteredSites.filter(site => site.district === activeDistrict);
    }
    
    if (activeReligion !== 'all') {
        filteredSites = filteredSites.filter(site => site.religion === activeReligion);
    }
    
    renderSites(filteredSites);
}

// Initialize filters
districtFilters.forEach(btn => {
    btn.addEventListener('click', function() {
        districtFilters.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filterSites();
    });
});

religionFilters.forEach(btn => {
    btn.addEventListener('click', function() {
        religionFilters.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filterSites();
    });
});

// Initial render
document.addEventListener('DOMContentLoaded', function() {
    renderSites(heritageSites);
});