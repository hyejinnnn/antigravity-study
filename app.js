// --- App State ---
let currentUser = null;
let currentLanguage = 'ko';
let registeredFlights = [];
let activeFlight = null;
let selectedRouteType = 'fast';

// Simulation timer variables
let timerInterval = null;
let simulatedMinutesOffset = 0; // used to shift time for warp triggers

// --- On Document Ready ---
document.addEventListener('DOMContentLoaded', () => {
  initApp();
  setupEventListeners();
  updateLanguageUI(currentLanguage);
});

// --- Initialize App ---
function initApp() {
  // Check if user is logged in
  const savedUser = localStorage.getItem('smart_airport_current_user');
  if (savedUser) {
    currentUser = savedUser;
    document.getElementById('user-display-name').textContent = currentUser;
    showAppScreen();
    loadFlights();
  } else {
    showAuthScreen();
  }
  
  // Set default language
  const savedLang = localStorage.getItem('smart_airport_language') || 'ko';
  currentLanguage = savedLang;
  document.getElementById('login-lang-select').value = currentLanguage;
  document.getElementById('app-lang-select').value = currentLanguage;
  
  // Load default flight registration date/time to now + 2 hours
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const later = new Date(now.getTime() + 120 * 60000);
  const timeStr = later.toTimeString().split(' ')[0].substring(0, 5);
  
  document.getElementById('reg-flight-date').value = dateStr;
  document.getElementById('reg-flight-time').value = timeStr;
  
  // Initialize map dropdown options
  populateMapSelectors();
  
  // Draw empty map
  const svg = document.getElementById('airport-svg');
  window.drawAirportMap(svg);
}

// --- Setup Event Listeners ---
function setupEventListeners() {
  // Auth Buttons
  document.getElementById('btn-login').addEventListener('click', handleLogin);
  document.getElementById('btn-guest').addEventListener('click', handleGuestLogin);
  document.getElementById('btn-logout').addEventListener('click', handleLogout);
  
  // Language selectors
  document.getElementById('login-lang-select').addEventListener('change', (e) => {
    setLanguage(e.target.value);
  });
  document.getElementById('app-lang-select').addEventListener('change', (e) => {
    setLanguage(e.target.value);
  });
  
  // Navigation Menu
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSectionId = item.getAttribute('data-target');
      switchSection(targetSectionId);
    });
  });
  
  // Flight Registration submission
  document.getElementById('btn-submit-flight').addEventListener('click', handleFlightRegistration);
  
  // QR webcam scanner controls
  document.getElementById('btn-start-webcam').addEventListener('click', startWebcamScan);
  document.getElementById('btn-stop-webcam').addEventListener('click', stopWebcamScan);
  
  // QR mock file upload
  const fileDropZone = document.getElementById('file-drop-zone');
  const fileInput = document.getElementById('qr-file-input');
  
  fileDropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', handleQRFileSelect);
  
  // Drag and drop for QR image
  fileDropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileDropZone.style.borderColor = 'var(--primary)';
  });
  fileDropZone.addEventListener('dragleave', () => {
    fileDropZone.style.borderColor = 'var(--border)';
  });
  fileDropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    fileDropZone.style.borderColor = 'var(--border)';
    if (e.dataTransfer.files.length > 0) {
      processQRImageFile(e.dataTransfer.files[0]);
    }
  });

  // Demo QR buttons
  document.getElementById('btn-demo-scan').addEventListener('click', () => loadDemoFlight('KE121'));
  document.getElementById('btn-demo-scan-transit').addEventListener('click', () => loadDemoFlight('OZ361'));
  
  // Pathfinding Controls
  document.getElementById('btn-find-path').addEventListener('click', triggerPathfinding);
  document.getElementById('btn-clear-path').addEventListener('click', clearPathfinding);
  
  // SVG Map Node Click handler (hook into window.onMapNodeClick)
  window.onMapNodeClick = (nodeId) => {
    const startSelect = document.getElementById('route-start-select');
    const endSelect = document.getElementById('route-end-select');
    
    const node = window.airportNodes[nodeId];
    if (!node) return;
    
    // Smart node selection based on node type
    if (node.type === 'gate') {
      // Set end destination
      endSelect.value = nodeId;
      window.selectedGateNode = nodeId;
    } else {
      // Set current starting position
      startSelect.value = nodeId;
      window.currentLocationNode = nodeId;
    }
    
    // Automatically find route if both are chosen
    triggerPathfinding();
    speak(currentLanguage === 'ko' ? `${node.nameKo}를 선택했습니다.` : `Selected ${node.nameEn}.`);
  };
  
  // Radio button change for route option
  const routePrefs = document.querySelectorAll('input[name="route-preference"]');
  routePrefs.forEach(radio => {
    radio.addEventListener('change', (e) => {
      // Remove active class from labels
      document.querySelectorAll('.route-radio-label').forEach(label => {
        label.classList.remove('active');
      });
      // Add active to parent label
      e.target.closest('.route-radio-label').classList.add('active');
      selectedRouteType = e.target.value;
      triggerPathfinding();
    });
  });

  // Alert simulation warps
  document.getElementById('btn-warp-boarding').addEventListener('click', () => warpSimulationTime('boarding'));
  document.getElementById('btn-warp-last-call').addEventListener('click', () => warpSimulationTime('last_call'));
  document.getElementById('btn-warp-closed').addEventListener('click', () => warpSimulationTime('closed'));
  
  // Boarding complete button
  document.getElementById('btn-complete-boarding').addEventListener('click', handleBoardingCompletion);
}

// --- Navigation Section Switcher ---
function switchSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll('.content-section');
  sections.forEach(s => s.classList.add('hidden'));
  
  // Show target section
  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.remove('hidden');
  }
  
  // Update nav active styles
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    if (item.getAttribute('data-target') === sectionId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Update header section title text
  const titleKey = document.querySelector(`.nav-item[data-target="${sectionId}"]`).id.replace('nav-btn-', 'nav_');
  const sectionHeader = document.getElementById('header-section-title');
  sectionHeader.setAttribute('data-i18n', titleKey);
  sectionHeader.textContent = window.translations[currentLanguage][titleKey];
  
  // Custom section triggers
  if (sectionId === 'section-map') {
    // Redraw map on enter
    triggerPathfinding();
  }
}

// --- Multilingual System (i18n) ---
function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('smart_airport_language', lang);
  
  // Sync dropdowns
  document.getElementById('login-lang-select').value = lang;
  document.getElementById('app-lang-select').value = lang;
  
  updateLanguageUI(lang);
  
  // If map directions list is rendering, update it immediately
  triggerPathfinding();
}

function updateLanguageUI(lang) {
  // Translate elements with data-i18n attribute
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (window.translations[lang] && window.translations[lang][key]) {
      el.textContent = window.translations[lang][key];
    }
  });
  
  // Translate title tag
  document.getElementById('title-tag').textContent = window.translations[lang].title + " - ICN T1";
  
  // Update inputs placeholder depending on language
  const userInp = document.getElementById('username-input');
  if (userInp) {
    userInp.placeholder = lang === 'ko' ? '이름 또는 닉네임 입력' : (lang === 'en' ? 'Enter Name or Nickname' : '输入姓名或昵称');
  }
  
  // Redraw the active flight banner countdown label
  updateCountdownUI();
}

// --- User Authentication (Auth) ---
function handleLogin() {
  const userInp = document.getElementById('username-input').value.trim();
  const errBox = document.getElementById('auth-alert');
  
  errBox.classList.add('hidden');
  
  if (!userInp) {
    errBox.textContent = currentLanguage === 'ko' ? '이름 또는 닉네임을 입력해주세요.' : 'Please enter a name or nickname.';
    errBox.classList.remove('hidden');
    return;
  }
  
  currentUser = userInp;
  localStorage.setItem('smart_airport_current_user', currentUser);
  document.getElementById('user-display-name').textContent = currentUser;
  
  showAppScreen();
  loadFlights();
  
  // Clear forms
  document.getElementById('username-input').value = '';
}

function handleGuestLogin() {
  const guestNames = {
    ko: '게스트',
    en: 'Guest',
    zh_cn: '游客',
    zh_tw: '遊客'
  };
  const name = guestNames[currentLanguage] || 'Guest';
  document.getElementById('username-input').value = name;
  handleLogin();
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('smart_airport_current_user');
  activeFlight = null;
  stopTimer();
  showAuthScreen();
}

function showAuthScreen() {
  document.getElementById('auth-screen').classList.remove('hidden');
  document.getElementById('app-screen').classList.add('hidden');
}

function showAppScreen() {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app-screen').classList.remove('hidden');
  switchSection('section-dashboard');
}

// --- Flight Management ---
function loadFlights() {
  const flightsData = localStorage.getItem(`smart_flights_${currentUser}`);
  if (flightsData) {
    registeredFlights = JSON.parse(flightsData);
  } else {
    registeredFlights = [];
  }
  renderFlightTable();
  
  // Set last flight as active
  if (registeredFlights.length > 0) {
    setActiveFlight(registeredFlights[registeredFlights.length - 1]);
  } else {
    setActiveFlight(null);
  }
}

function saveFlights() {
  localStorage.setItem(`smart_flights_${currentUser}`, JSON.stringify(registeredFlights));
}

function handleFlightRegistration() {
  const flightNum = document.getElementById('reg-flight-num').value.trim().toUpperCase();
  const depDate = document.getElementById('reg-flight-date').value;
  const depTime = document.getElementById('reg-flight-time').value;
  const gateNode = document.getElementById('reg-flight-gate').value;
  
  const errBox = document.getElementById('reg-alert');
  const okBox = document.getElementById('reg-success');
  
  errBox.classList.add('hidden');
  okBox.classList.add('hidden');
  
  if (!flightNum || !depDate || !depTime || !gateNode) {
    errBox.textContent = window.translations[currentLanguage].flight_reg_error;
    errBox.classList.remove('hidden');
    return;
  }
  
  const newFlight = {
    id: 'FL_' + Date.now(),
    flightNum,
    depDate,
    depTime,
    gateNode
  };
  
  registeredFlights.push(newFlight);
  saveFlights();
  renderFlightTable();
  setActiveFlight(newFlight);
  
  okBox.textContent = window.translations[currentLanguage].flight_reg_success;
  okBox.classList.remove('hidden');
  
  // Reset form inputs
  document.getElementById('reg-flight-num').value = '';
}

function deleteFlight(flightId) {
  registeredFlights = registeredFlights.filter(f => f.id !== flightId);
  saveFlights();
  renderFlightTable();
  
  if (activeFlight && activeFlight.id === flightId) {
    if (registeredFlights.length > 0) {
      setActiveFlight(registeredFlights[registeredFlights.length - 1]);
    } else {
      setActiveFlight(null);
    }
  }
}

function renderFlightTable() {
  const listElement = document.getElementById('registered-flights-list');
  listElement.innerHTML = '';
  
  if (registeredFlights.length === 0) {
    listElement.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);" data-i18n="no_flights">등록된 항공편이 없습니다...</td></tr>`;
    updateLanguageUI(currentLanguage); // translate the empty state
    return;
  }
  
  registeredFlights.forEach(flight => {
    const row = document.createElement('tr');
    
    // Format gate text
    const gateName = window.airportNodes[flight.gateNode] ? window.airportNodes[flight.gateNode].nameKo : flight.gateNode;
    
    row.innerHTML = `
      <td><strong>${flight.flightNum}</strong></td>
      <td>${flight.depDate}</td>
      <td>${flight.depTime}</td>
      <td><span class="text-primary font-bold">${gateName}</span></td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteFlight('${flight.id}')">${window.translations[currentLanguage].flight_delete}</button></td>
    `;
    
    listElement.appendChild(row);
  });
}

function setActiveFlight(flight) {
  activeFlight = flight;
  simulatedMinutesOffset = 0; // reset warp
  
  const banner = document.getElementById('active-flight-banner');
  const dashNoFlight = document.getElementById('dashboard-no-flight');
  const dashActiveFlight = document.getElementById('dashboard-active-flight');
  
  if (flight) {
    banner.classList.remove('hidden');
    dashNoFlight.classList.add('hidden');
    dashActiveFlight.classList.remove('hidden');
    
    // Update banner UI
    document.getElementById('banner-flight-badge').textContent = flight.flightNum;
    const gateName = window.airportNodes[flight.gateNode] ? window.airportNodes[flight.gateNode].nameKo : flight.gateNode;
    document.getElementById('banner-gate-val').textContent = gateName;
    
    // Update Dashboard UI
    document.getElementById('dash-flight-no').textContent = flight.flightNum;
    document.getElementById('dash-flight-gate').textContent = gateName;
    document.getElementById('dash-flight-time').textContent = `${flight.depDate} ${flight.depTime}`;
    
    // Calculate boarding start time (departure time - 40 minutes)
    const [h, m] = flight.depTime.split(':').map(Number);
    let bh = h;
    let bm = m - 40;
    if (bm < 0) {
      bm += 60;
      bh -= 1;
    }
    const bhStr = String(bh).padStart(2, '0');
    const bmStr = String(bm).padStart(2, '0');
    document.getElementById('dash-flight-boarding').textContent = `${bhStr}:${bmStr}`;
    
    // Update Wayfinding selector destination gate automatically
    document.getElementById('route-end-select').value = flight.gateNode;
    window.selectedGateNode = flight.gateNode;
    
    // Set default current location if not set yet (e.g. Check-in Counter J)
    if (!window.currentLocationNode) {
      // For transit flight OZ361, set default start to incoming gate Gate_5
      if (flight.flightNum === 'OZ361') {
        window.currentLocationNode = 'Gate_5';
      } else {
        window.currentLocationNode = 'Checkin_J';
      }
      document.getElementById('route-start-select').value = window.currentLocationNode;
    }
    
    // Also update Alert View Title
    document.getElementById('alerts-flight-no').textContent = flight.flightNum;
    
    // Reset completion screens
    document.getElementById('boarding-completion-success-card').classList.add('hidden');
    document.getElementById('btn-complete-boarding').classList.remove('hidden');
    
    startTimer();
  } else {
    banner.classList.add('hidden');
    dashNoFlight.classList.remove('hidden');
    dashActiveFlight.classList.add('hidden');
    stopTimer();
  }
}

// --- QR Scanner Functionality ---
let isScanning = false;
let animationFrameId = null;

function startWebcamScan() {
  const video = document.getElementById('webcam-video');
  const canvas = document.getElementById('qr-canvas');
  const errBox = document.getElementById('qr-alert');
  const okBox = document.getElementById('qr-success');
  
  errBox.classList.add('hidden');
  okBox.classList.add('hidden');
  
  if (isScanning) return;
  
  navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
    .then((stream) => {
      window.webcamStream = stream;
      video.srcObject = stream;
      video.setAttribute("playsinline", true); // required to tell iOS safari we don't want fullscreen
      video.play();
      isScanning = true;
      
      document.getElementById('btn-start-webcam').classList.add('hidden');
      document.getElementById('btn-stop-webcam').classList.remove('hidden');
      
      animationFrameId = requestAnimationFrame(scanTick);
    })
    .catch((err) => {
      console.error(err);
      errBox.textContent = "웹캠에 접근할 수 없습니다. 권한 설정을 확인하세요.";
      errBox.classList.remove('hidden');
    });
}

function stopWebcamScan() {
  isScanning = false;
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
  
  if (window.webcamStream) {
    window.webcamStream.getTracks().forEach(track => track.stop());
    window.webcamStream = null;
  }
  
  document.getElementById('btn-start-webcam').classList.remove('hidden');
  document.getElementById('btn-stop-webcam').classList.add('hidden');
}

function scanTick() {
  if (!isScanning) return;
  
  const video = document.getElementById('webcam-video');
  const canvas = document.getElementById('qr-canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  
  if (video.readyState === video.HAVE_ENOUGH_DATA) {
    canvas.height = video.videoHeight;
    canvas.width = video.videoWidth;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    // Run jsQR
    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: "dontInvert",
    });
    
    if (code) {
      // QR Code detected!
      console.log("Found QR code", code.data);
      processQRData(code.data);
      stopWebcamScan();
      return;
    }
  }
  animationFrameId = requestAnimationFrame(scanTick);
}

function handleQRFileSelect(e) {
  if (e.target.files.length > 0) {
    processQRImageFile(e.target.files[0]);
  }
}

function processQRImageFile(file) {
  const errBox = document.getElementById('qr-alert');
  const okBox = document.getElementById('qr-success');
  errBox.classList.add('hidden');
  okBox.classList.add('hidden');
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);
      
      if (code) {
        processQRData(code.data);
      } else {
        errBox.textContent = window.translations[currentLanguage].qr_scan_error;
        errBox.classList.remove('hidden');
        speak(currentLanguage === 'ko' ? "큐알 코드를 찾을 수 없습니다." : "QR code not detected.");
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function processQRData(dataString) {
  const errBox = document.getElementById('qr-alert');
  const okBox = document.getElementById('qr-success');
  
  try {
    // Expected format: JSON
    // e.g. {"flight":"KE121","date":"2026-06-18","time":"14:30","gate":"Gate_12"}
    const data = JSON.parse(dataString);
    
    if (!data.flight || !data.date || !data.time || !data.gate) {
      throw new Error("Invalid format");
    }
    
    const newFlight = {
      id: 'FL_' + Date.now(),
      flightNum: data.flight.toUpperCase(),
      depDate: data.date,
      depTime: data.time,
      gateNode: data.gate
    };
    
    // Register flight
    registeredFlights.push(newFlight);
    saveFlights();
    renderFlightTable();
    setActiveFlight(newFlight);
    
    // Alert user
    okBox.textContent = window.translations[currentLanguage].qr_scan_success;
    okBox.classList.remove('hidden');
    
    // Play sound and voice
    playChime();
    speak(currentLanguage === 'ko' ? "탑승권 인식이 성공하였습니다. 길찾기 지도로 안내합니다." : "Boarding pass scanned successfully. Navigating to the map.");
    
    // Auto switch to Wayfinding view after 1.5 seconds
    setTimeout(() => {
      switchSection('section-map');
    }, 1500);
    
  } catch (e) {
    console.error(e);
    errBox.textContent = window.translations[currentLanguage].qr_scan_error;
    errBox.classList.remove('hidden');
  }
}

// --- Load Simulated/Demo Flight ---
function loadDemoFlight(type) {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  
  // Set flight time to now + 50 minutes so it transitions nicely to Boarding status (40 mins before dep) very quickly
  const boardingTime = new Date(now.getTime() + 45 * 60000); // 45 mins later
  const timeStr = boardingTime.toTimeString().split(' ')[0].substring(0, 5);
  
  let mockQR = "";
  if (type === 'KE121') {
    mockQR = JSON.stringify({
      flight: "KE121",
      date: dateStr,
      time: timeStr,
      gate: "Gate_12"
    });
    // For standard, we start at checkin J
    window.currentLocationNode = 'Checkin_J';
  } else if (type === 'OZ361') {
    mockQR = JSON.stringify({
      flight: "OZ361",
      date: dateStr,
      time: timeStr,
      gate: "Gate_115" // Concourse Gate (requires shuttle train!)
    });
    // For transit, passenger arrived at Gate 5
    window.currentLocationNode = 'Gate_5';
  }
  
  processQRData(mockQR);
}

// --- Wayfinding / Dijkstra Routing ---
function populateMapSelectors() {
  const startSelect = document.getElementById('route-start-select');
  const endSelect = document.getElementById('route-end-select');
  
  startSelect.innerHTML = `<option value="">${window.translations[currentLanguage].select_start}</option>`;
  endSelect.innerHTML = `<option value="">${window.translations[currentLanguage].select_end}</option>`;
  
  // Sort node entries for clean lists
  const nodesArr = Object.values(window.airportNodes);
  
  nodesArr.forEach(node => {
    const text = currentLanguage === 'ko' ? node.nameKo : (currentLanguage === 'en' ? node.nameEn : node.nameZh);
    
    // Gates are destinations, others are starting points (although gates can also be starting points for transit)
    const opt = `<option value="${node.id}">${text} (${node.id})</option>`;
    startSelect.innerHTML += opt;
    
    if (node.type === 'gate') {
      endSelect.innerHTML += opt;
    }
  });
  
  // Bind select changes to auto-pathfinding
  startSelect.addEventListener('change', (e) => {
    window.currentLocationNode = e.target.value;
    triggerPathfinding();
  });
  
  endSelect.addEventListener('change', (e) => {
    window.selectedGateNode = e.target.value;
    triggerPathfinding();
  });
}

function triggerPathfinding() {
  const startId = window.currentLocationNode;
  const endId = window.selectedGateNode;
  
  const resultsBox = document.getElementById('path-results-box');
  const stepsList = document.getElementById('directions-steps-list');
  const svg = document.getElementById('airport-svg');
  
  if (!startId || !endId) {
    resultsBox.classList.add('hidden');
    window.drawAirportMap(svg, null); // redraw empty map outline
    return;
  }
  
  // Run pathfinder
  const pathResult = window.calculatePath(startId, endId, selectedRouteType);
  
  if (pathResult) {
    resultsBox.classList.remove('hidden');
    document.getElementById('route-time-val').textContent = pathResult.time;
    document.getElementById('route-dist-val').textContent = pathResult.distance;
    
    // Draw on SVG map
    window.drawAirportMap(svg, pathResult);
    
    // Generate text directions
    stepsList.innerHTML = '';
    const directions = window.generateDirections(pathResult.path, currentLanguage);
    
    directions.forEach((step, idx) => {
      const stepEl = document.createElement('div');
      stepEl.className = 'direction-step-item';
      stepEl.innerHTML = `
        <div class="direction-number">${idx + 1}</div>
        <div class="direction-text">${step.instruction}</div>
      `;
      stepsList.appendChild(stepEl);
    });
  } else {
    resultsBox.classList.add('hidden');
    window.drawAirportMap(svg, null);
    stepsList.innerHTML = `<div style="color:var(--danger); padding:10px;">경로를 찾을 수 없습니다.</div>`;
  }
}

function clearPathfinding() {
  window.currentLocationNode = null;
  window.selectedGateNode = null;
  
  document.getElementById('route-start-select').value = '';
  document.getElementById('route-end-select').value = '';
  document.getElementById('path-results-box').classList.add('hidden');
  
  const svg = document.getElementById('airport-svg');
  window.drawAirportMap(svg, null);
}

// --- Live Boarding Notification Systems ---
let lastAnnouncedStatus = null;

function startTimer() {
  stopTimer();
  tickBoardingCountdown(); // run immediately
  timerInterval = setInterval(tickBoardingCountdown, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function tickBoardingCountdown() {
  if (!activeFlight) return;
  
  const now = new Date();
  
  // Parse departure time on current day
  const [depH, depM] = activeFlight.depTime.split(':').map(Number);
  const depDateObj = new Date(now.getTime());
  depDateObj.setHours(depH, depM, 0, 0);
  
  // Apply simulation warp offset (in minutes)
  const simulatedTime = new Date(now.getTime() + simulatedMinutesOffset * 60000);
  
  // Calculate differences (milliseconds)
  const diffMs = depDateObj.getTime() - simulatedTime.getTime();
  const diffMins = diffMs / 60000;
  
  let countdownText = "00:00:00";
  let statusText = "WAITING";
  let statusBadgeClass = "status_waiting";
  let statusColor = "var(--primary)";
  
  // Determine state based on minutes remaining
  // WAITING: > 40 minutes remaining
  // BOARDING: 15 to 40 minutes remaining
  // LAST_CALL: 5 to 15 minutes remaining
  // CLOSED: < 5 minutes remaining (Gate Closed)
  // DEPARTED: < 0 minutes (Departed)
  
  let activeStateId = "timeline-waiting";
  let isDangerState = false;
  
  if (localStorage.getItem(`flight_complete_${activeFlight.id}`) === 'true') {
    statusText = "COMPLETED";
    statusBadgeClass = "status_completed";
    countdownText = "--:--:--";
    activeStateId = "";
  } else if (diffMins <= 0) {
    statusText = "DEPARTED";
    statusBadgeClass = "status_closed";
    countdownText = "00:00:00";
    activeStateId = "timeline-closed";
    isDangerState = true;
  } else {
    // Format countdown hh:mm:ss
    const hours = Math.floor(diffMs / 3600000);
    const minutes = Math.floor((diffMs % 3600000) / 60000);
    const seconds = Math.floor((diffMs % 60000) / 1000);
    
    countdownText = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    const boardingDiffMins = diffMins - 40; // time left until boarding starts
    
    if (diffMins <= 5) {
      statusText = "CLOSED";
      statusBadgeClass = "status_closed";
      activeStateId = "timeline-closed";
      isDangerState = true;
    } else if (diffMins <= 15) {
      statusText = "LAST_CALL";
      statusBadgeClass = "status_last_call";
      activeStateId = "timeline-last-call";
      isDangerState = true;
    } else if (diffMins <= 40) {
      statusText = "BOARDING";
      statusBadgeClass = "status_boarding";
      activeStateId = "timeline-boarding";
    } else {
      statusText = "WAITING";
      statusBadgeClass = "status_waiting";
      activeStateId = "timeline-waiting";
    }
  }
  
  // Render countdowns
  document.getElementById('banner-time-val').textContent = countdownText;
  document.getElementById('dash-time-countdown').textContent = countdownText;
  document.getElementById('alerts-countdown-time').textContent = countdownText;
  
  // Render status badge in header
  const statusBadge = document.getElementById('banner-status-badge');
  statusBadge.setAttribute('data-i18n', statusBadgeClass);
  statusBadge.textContent = window.translations[currentLanguage][statusBadgeClass];
  
  // Render status on Dashboard card
  const dashStatus = document.getElementById('dash-status-display');
  dashStatus.textContent = statusText;
  
  // Update styling depending on status danger level
  if (isDangerState) {
    statusBadge.style.backgroundColor = 'var(--danger)';
    dashStatus.style.backgroundColor = '#fee2e2';
    dashStatus.style.color = 'var(--danger)';
  } else if (statusText === 'BOARDING') {
    statusBadge.style.backgroundColor = 'var(--success)';
    dashStatus.style.backgroundColor = '#d1fae5';
    dashStatus.style.color = 'var(--success)';
  } else if (statusText === 'COMPLETED') {
    statusBadge.style.backgroundColor = 'var(--success)';
    dashStatus.style.backgroundColor = '#d1fae5';
    dashStatus.style.color = 'var(--success)';
  } else {
    statusBadge.style.backgroundColor = 'var(--primary)';
    dashStatus.style.backgroundColor = 'var(--primary-light)';
    dashStatus.style.color = 'var(--primary)';
  }
  
  // Update Alert status timeline visual
  updateAlertTimelineUI(activeStateId, isDangerState);
  
  // Trigger chime & TTS voice notifications on state transition
  if (lastAnnouncedStatus !== statusText && statusText !== "WAITING") {
    triggerAlertBroadcast(statusText);
    lastAnnouncedStatus = statusText;
  }
}

function updateCountdownUI() {
  if (activeFlight) {
    const statusBadge = document.getElementById('banner-status-badge');
    const key = statusBadge.getAttribute('data-i18n');
    if (key && window.translations[currentLanguage][key]) {
      statusBadge.textContent = window.translations[currentLanguage][key];
    }
  }
}

function updateAlertTimelineUI(activeId, isDanger) {
  // Clear all timeline step active classes
  const steps = document.querySelectorAll('.timeline-step');
  steps.forEach(s => {
    s.classList.remove('active');
    s.classList.remove('danger-active');
  });
  
  if (!activeId) return;
  
  const currentStep = document.getElementById(activeId);
  if (currentStep) {
    if (isDanger) {
      currentStep.classList.add('danger-active');
    } else {
      currentStep.classList.add('active');
    }
  }
}

// --- Time Warps for Simulator ---
function warpSimulationTime(targetState) {
  if (!activeFlight) return;
  
  const now = new Date();
  const [depH, depM] = activeFlight.depTime.split(':').map(Number);
  const depDateObj = new Date(now.getTime());
  depDateObj.setHours(depH, depM, 0, 0);
  
  const diffMs = depDateObj.getTime() - now.getTime();
  const diffMins = diffMs / 60000;
  
  if (targetState === 'boarding') {
    // Boarding is active between 15 and 40 minutes remaining
    // Set warp so exactly 30 minutes remain
    simulatedMinutesOffset = diffMins - 30;
  } else if (targetState === 'last_call') {
    // Last call is active between 5 and 15 minutes remaining
    // Set warp so exactly 10 minutes remain
    simulatedMinutesOffset = diffMins - 10;
  } else if (targetState === 'closed') {
    // Closed is active when less than 5 minutes remain
    // Set warp so exactly 3 minutes remain
    simulatedMinutesOffset = diffMins - 3;
  }
  
  tickBoardingCountdown(); // refresh state instantly
}

// --- Voice announcements (TTS) and chime triggers ---
function playChime() {
  const chimeOn = document.getElementById('toggle-chime').checked;
  if (!chimeOn) return;
  
  const audio = document.getElementById('chime-sound');
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch(e => console.log("Audio play blocked: require user click first", e));
  }
}

function getBestVoice(lang) {
  const voices = window.speechSynthesis.getVoices();
  let filtered = [];
  
  if (lang === 'en') {
    filtered = voices.filter(v => v.lang.toLowerCase().startsWith('en'));
    const preferred = ['Samantha', 'Tessa', 'Victoria', 'Hazel', 'Zira'];
    for (const name of preferred) {
      const found = filtered.find(v => v.name.includes(name));
      if (found) return found;
    }
  } else if (lang.startsWith('zh')) {
    filtered = voices.filter(v => v.lang.toLowerCase().startsWith('zh'));
    const preferred = ['Ting-Ting', 'Tingting', 'Mei-Jia', 'Meijia', 'Liting', 'Sin-Ji', 'Sinji'];
    for (const name of preferred) {
      const found = filtered.find(v => v.name.includes(name));
      if (found) return found;
    }
  } else {
    // Korean
    filtered = voices.filter(v => v.lang.toLowerCase().startsWith('ko'));
    const preferred = ['Yuna', 'Sora', 'Seoyeon', 'Heami', 'Narae', 'Google'];
    for (const name of preferred) {
      const found = filtered.find(v => v.name.includes(name));
      if (found) return found;
    }
  }
  return filtered[0] || null;
}

function speak(text) {
  const voiceOn = document.getElementById('toggle-voice-guidance').checked;
  if (!voiceOn) return;
  
  // Check if voice synthesis is loading/speaking
  window.speechSynthesis.cancel(); // stop previous
  
  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set voice locale
  let langKey = 'ko';
  if (currentLanguage === 'en') {
    langKey = 'en';
    utterance.lang = 'en-US';
  } else if (currentLanguage === 'zh_cn') {
    langKey = 'zh';
    utterance.lang = 'zh-CN';
  } else if (currentLanguage === 'zh_tw') {
    langKey = 'zh';
    utterance.lang = 'zh-TW';
  } else {
    langKey = 'ko';
    utterance.lang = 'ko-KR'; // Korean default
  }
  
  const selectedVoice = getBestVoice(langKey);
  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }
  
  // Flight attendant announcer tuning (softer, friendly slightly higher pitch + slower clear pacing)
  utterance.pitch = 1.12; 
  utterance.rate = 0.90;  
  
  window.speechSynthesis.speak(utterance);
}

function triggerAlertBroadcast(status) {
  playChime();
  
  setTimeout(() => {
    if (!activeFlight) return;
    
    const gateName = window.airportNodes[activeFlight.gateNode] ? window.airportNodes[activeFlight.gateNode].nameKo : activeFlight.gateNode;
    const gateNameEn = window.airportNodes[activeFlight.gateNode] ? window.airportNodes[activeFlight.gateNode].nameEn : activeFlight.gateNode;
    const gateNameZh = window.airportNodes[activeFlight.gateNode] ? window.airportNodes[activeFlight.gateNode].nameZh : activeFlight.gateNode;
    
    let announceText = "";
    
    if (status === 'BOARDING') {
      if (currentLanguage === 'ko') {
        announceText = `알림 안내 드립니다. ${activeFlight.flightNum}편 탑승이 개시되었습니다. 탑승객께서는 ${gateName}로 오셔서 탑승해 주시기 바랍니다.`;
      } else if (currentLanguage === 'en') {
        announceText = `Attention passengers. Boarding has commenced for flight ${activeFlight.flightNum.split('').join(' ')}. Please proceed to ${gateNameEn} for boarding.`;
      } else {
        announceText = `各位旅客请注意，飞往 ${activeFlight.flightNum.split('').join(' ')} 航班登机已开始。请旅客们前往 ${gateNameZh} 准备登机。`;
      }
    } else if (status === 'LAST_CALL') {
      if (currentLanguage === 'ko') {
        announceText = `최종 탑승 안내 드립니다. ${activeFlight.flightNum}편의 탑승이 곧 마감됩니다. 아직 탑승하지 않으신 승객께서는 지금 즉시 ${gateName}로 뛰어 주시기 바랍니다.`;
      } else if (currentLanguage === 'en') {
        announceText = `This is the final call for flight ${activeFlight.flightNum.split('').join(' ')}. Gate closing is imminent. Please proceed to ${gateNameEn} immediately.`;
      } else {
        announceText = `这是最后的催促登机广播。飞往 ${activeFlight.flightNum.split('').join(' ')} 航班登机即将截止。请尚未登机的旅客立刻前往 ${gateNameZh} 登机。`;
      }
    } else if (status === 'CLOSED') {
      if (currentLanguage === 'ko') {
        announceText = `${activeFlight.flightNum}편 탑승이 마감되었습니다. 게이트 문이 닫혔습니다.`;
      } else if (currentLanguage === 'en') {
        announceText = `Boarding is closed for flight ${activeFlight.flightNum.split('').join(' ')}. The gate is now closed.`;
      } else {
        announceText = `飞往 ${activeFlight.flightNum.split('').join(' ')} 航班登机已截止。登机口门已关闭。`;
      }
    }
    
    if (announceText) {
      speak(announceText);
    }
  }, 1000); // delay after chime
}

// --- Boarding Completion Handler ---
function handleBoardingCompletion() {
  if (!activeFlight) return;
  
  localStorage.setItem(`flight_complete_${activeFlight.id}`, 'true');
  
  document.getElementById('btn-complete-boarding').classList.add('hidden');
  document.getElementById('boarding-completion-success-card').classList.remove('hidden');
  
  playChime();
  speak(currentLanguage === 'ko' ? "탑승이 완료되었습니다. 이용해주셔서 감사합니다." : "Boarding confirmed. Thank you for choosing our service.");
  
  // Recalculate countdown instantly
  tickBoardingCountdown();
}

// --- Global helpers ---
window.switchSection = switchSection;
window.deleteFlight = deleteFlight;
