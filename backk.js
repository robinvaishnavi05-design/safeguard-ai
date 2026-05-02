.let ST = { lat: 0, lng: 0, map: null, marker: null };

// 1. UPDATED User Registration (Merges both versions)
function saveUser() {
    // Grab values from the input boxes
    const name = document.getElementById('regName').value;
    const c1Name = document.getElementById('regContact1').value;
    const c1Num = document.getElementById('regNum1').value;
    const c2Name = document.getElementById('regContact2').value;
    const c2Num = document.getElementById('regNum2').value;

    if (!name) return alert("Please enter your name!");

    // Update the Dashboard Display
    // Make sure your welcome element is named 'welcomeName' or 'navName'
    const welcome = document.getElementById('welcomeName');
    if(welcome) welcome.textContent = name;
    
    // Update Contact 1 in the side panel
    if(c1Name) document.getElementById('displayC1Name').textContent = c1Name;
    if(c1Num) document.getElementById('displayC1Num').textContent = c1Num;
    
    // Update Contact 2 in the side panel
    if(c2Name) document.getElementById('displayC2Name').textContent = c2Name;
    if(c2Num) document.getElementById('displayC2Num').textContent = c2Num;

    // Hide Overlay (Using your specific ID 'regOverlay')
    document.getElementById('regOverlay').style.display = 'none';
    
    // START THE APP (The most important part!)
    initApp();
    
    console.log("Profile Saved and App Initialized: " + name);
}

// 2. Initialize Dashboard
function initApp() {
    ST.map = L.map('map', { zoomControl: false }).setView([12.9716, 77.5946], 15);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(ST.map);
    ST.marker = L.marker([12.9716, 77.5946]).addTo(ST.map);

    startTracking();
    log("info", "Shield System Online");
}

// 3. Live GPS Tracking
function startTracking() {
    navigator.geolocation.watchPosition(pos => {
        const { latitude: lat, longitude: lng } = pos.coords;
        ST.lat = lat; ST.lng = lng;
        ST.marker.setLatLng([lat, lng]);
        ST.map.panTo([lat, lng]);
        
        // Match your HTML ID (vCoords or vLat/vLng)
        const coordsEl = document.getElementById('vCoords');
        if(coordsEl) coordsEl.textContent = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        
        updateRisk(Math.floor(Math.random() * 20));
    });
}

// 4. Risk Logic
function updateRisk(score) {
    const ring = document.getElementById('ringFill');
    const num = document.getElementById('ringNum');
    if(ring && num) {
        const offset = 452 - (score / 100) * 452;
        ring.style.strokeDashoffset = offset;
        num.textContent = score;
    }
}

// 5. Emergency SOS
function triggerSOS() {
    log("alert", "🆘 SOS TRIGGERED!");
    updateRisk(99);
    document.getElementById('riskStatus').textContent = "🚨 DANGER DETECTED";
    document.getElementById('riskStatus').style.color = "var(--red)";
    
    // Alert the contact badges
    const b1 = document.getElementById('c1');
    const b2 = document.getElementById('c2');
    if(b1) { b1.textContent = "ALERTED"; b1.style.color = "var(--red)"; }
    if(b2) { b2.textContent = "CALLING..."; b2.style.color = "var(--red)"; }
}

// 6. Utils
function log(type, text) {
    const feed = document.getElementById('logFeed');
    if(!feed) return;
    const div = document.createElement('div');
    div.style.color = type === 'alert' ? 'var(--red)' : 'var(--white)';
    div.style.marginBottom = "5px";
    div.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;
    feed.prepend(div);
}

setInterval(() => {
    const clock = document.getElementById('navClock');
    if(clock) clock.textContent = new Date().toLocaleTimeString();
}, 1000);