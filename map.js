// airport graph representing Incheon International Airport Terminal 1 (ICN T1) & Concourse (탑승동)
const airportNodes = {
  // --- Check-in Area (3F Public Area) ---
  'Checkin_A': { id: 'Checkin_A', nameKo: '체크인 카운터 A', nameEn: 'Check-in Counter A', nameZh: '值机柜台 A', x: 100, y: 350, type: 'checkin' },
  'Checkin_D': { id: 'Checkin_D', nameKo: '체크인 카운터 D', nameEn: 'Check-in Counter D', nameZh: '值机柜台 D', x: 250, y: 350, type: 'checkin' },
  'Checkin_G': { id: 'Checkin_G', nameKo: '체크인 카운터 G', nameEn: 'Check-in Counter G', nameZh: '值机柜台 G', x: 450, y: 350, type: 'checkin' },
  'Checkin_J': { id: 'Checkin_J', nameKo: '체크인 카운터 J', nameEn: 'Check-in Counter J', nameZh: '值机柜台 J', x: 650, y: 350, type: 'checkin' },
  'Checkin_M': { id: 'Checkin_M', nameKo: '체크인 카운터 M', nameEn: 'Check-in Counter M', nameZh: '值机柜台 M', x: 850, y: 350, type: 'checkin' },

  // --- Security Checkpoints (Border to Duty Free Zone) ---
  'Security_1': { id: 'Security_1', nameKo: '제1 보안검색대', nameEn: 'Security Checkpoint 1', nameZh: '1号安检口', x: 180, y: 280, type: 'security' },
  'Security_2': { id: 'Security_2', nameKo: '제2 보안검색대', nameEn: 'Security Checkpoint 2', nameZh: '2号安检口', x: 380, y: 280, type: 'security' },
  'Security_3': { id: 'Security_3', nameKo: '제3 보안검색대', nameEn: 'Security Checkpoint 3', nameZh: '3号安检口', x: 580, y: 280, type: 'security' },
  'Security_4': { id: 'Security_4', nameKo: '제4 보안검색대', nameEn: 'Security Checkpoint 4', nameZh: '4号安检口', x: 780, y: 280, type: 'security' },

  // --- Duty Free Area (Airside 3F) ---
  'DutyFree_West': { id: 'DutyFree_West', nameKo: '서편 면세구역', nameEn: 'Duty Free West', nameZh: '西侧免税区', x: 200, y: 220, type: 'facility' },
  'DutyFree_Center': { id: 'DutyFree_Center', nameKo: '중앙 면세구역 / 스타에비뉴', nameEn: 'Duty Free Center / Star Avenue', nameZh: '中央免税区', x: 480, y: 220, type: 'facility' },
  'DutyFree_East': { id: 'DutyFree_East', nameKo: '동편 면세구역', nameEn: 'Duty Free East', nameZh: '东侧免税区', x: 760, y: 220, type: 'facility' },

  // --- Transit / Lounge Area (4F Airside) ---
  'Lounge_West': { id: 'Lounge_West', nameKo: '서편 마티나 라운지 (4층)', nameEn: 'Matina Lounge West (4F)', nameZh: '西侧美居休息室 (4楼)', x: 200, y: 170, type: 'lounge' },
  'Lounge_East': { id: 'Lounge_East', nameKo: '동편 아시아나 라운지 (4층)', nameEn: 'Asiana Lounge East (4F)', nameZh: '东侧韩亚航空休息室 (4楼)', x: 760, y: 170, type: 'lounge' },
  
  // --- Transit Security (환승 검색대) ---
  'Transit_Security_West': { id: 'Transit_Security_West', nameKo: '서편 환승보안검색대', nameEn: 'Transit Security West', nameZh: '西侧中转安检口', x: 300, y: 220, type: 'security' },
  'Transit_Security_East': { id: 'Transit_Security_East', nameKo: '동편 환승보안검색대', nameEn: 'Transit Security East', nameZh: '东侧中转安检口', x: 660, y: 220, type: 'security' },

  // --- Shuttle Train Stations (B1 Level) ---
  'Shuttle_T1_Center': { id: 'Shuttle_T1_Center', nameKo: 'T1 셔틀트레인 승강장 (지하)', nameEn: 'T1 Shuttle Train Station (B1)', nameZh: 'T1 航站楼穿梭列车乘车处 (地下)', x: 480, y: 120, type: 'train' },
  'Shuttle_Concourse': { id: 'Shuttle_Concourse', nameKo: '탑승동 셔틀트레인 승강장 (지하)', nameEn: 'Concourse Shuttle Train Station (B1)', nameZh: '搭乘栋穿梭列车乘车处 (地下)', x: 480, y: 40, type: 'train' },
  
  // --- Main Boarding Gates (3F Airside) ---
  'Gate_5': { id: 'Gate_5', nameKo: '5번 게이트', nameEn: 'Gate 5', nameZh: '5号登机口', x: 50, y: 220, type: 'gate' },
  'Gate_12': { id: 'Gate_12', nameKo: '12번 게이트', nameEn: 'Gate 12', nameZh: '12号登机口', x: 120, y: 220, type: 'gate' },
  'Gate_18': { id: 'Gate_18', nameKo: '18번 게이트', nameEn: 'Gate 18', nameZh: '18号登机口', x: 280, y: 220, type: 'gate' },
  'Gate_24': { id: 'Gate_24', nameKo: '24번 게이트', nameEn: 'Gate 24', nameZh: '24号登机口', x: 400, y: 220, type: 'gate' },
  'Gate_30': { id: 'Gate_30', nameKo: '30번 게이트', nameEn: 'Gate 30', nameZh: '30号登机口', x: 560, y: 220, type: 'gate' },
  'Gate_35': { id: 'Gate_35', nameKo: '35번 게이트', nameEn: 'Gate 35', nameZh: '35号登机口', x: 620, y: 220, type: 'gate' },
  'Gate_42': { id: 'Gate_42', nameKo: '42번 게이트', nameEn: 'Gate 42', nameZh: '42号登机口', x: 820, y: 220, type: 'gate' },
  'Gate_48': { id: 'Gate_48', nameKo: '48번 게이트', nameEn: 'Gate 48', nameZh: '48号登机口', x: 910, y: 220, type: 'gate' },
  
  // --- Concourse Boarding Gates (탑승동, 100번대 게이트) ---
  'Gate_106': { id: 'Gate_106', nameKo: '106번 게이트 (탑승동)', nameEn: 'Gate 106 (Concourse)', nameZh: '106号登机口 (搭乘栋)', x: 250, y: 40, type: 'gate' },
  'Gate_115': { id: 'Gate_115', nameKo: '115번 게이트 (탑승동)', nameEn: 'Gate 115 (Concourse)', nameZh: '115号登机口 (搭乘栋)', x: 380, y: 40, type: 'gate' },
  'Gate_123': { id: 'Gate_123', nameKo: '123번 게이트 (탑승동)', nameEn: 'Gate 123 (Concourse)', nameZh: '123号登机口 (搭乘栋)', x: 580, y: 40, type: 'gate' },
  'Gate_128': { id: 'Gate_128', nameKo: '128번 게이트 (탑승동)', nameEn: 'Gate 128 (Concourse)', nameZh: '128号登机口 (搭乘栋)', x: 720, y: 40, type: 'gate' }
};

// Edges connecting airport nodes
// format: { from: 'NodeA', to: 'NodeB', distance: meters, type: 'walk'|'moving_walk'|'security'|'escalator'|'stairs'|'elevator'|'shuttle_train' }
const airportEdges = [
  // Checkins to Security
  { from: 'Checkin_A', to: 'Security_1', distance: 100, type: 'walk' },
  { from: 'Checkin_D', to: 'Security_1', distance: 80, type: 'walk' },
  { from: 'Checkin_D', to: 'Security_2', distance: 120, type: 'walk' },
  { from: 'Checkin_G', to: 'Security_2', distance: 80, type: 'walk' },
  { from: 'Checkin_G', to: 'Security_3', distance: 110, type: 'walk' },
  { from: 'Checkin_J', to: 'Security_3', distance: 80, type: 'walk' },
  { from: 'Checkin_J', to: 'Security_4', distance: 120, type: 'walk' },
  { from: 'Checkin_M', to: 'Security_4', distance: 90, type: 'walk' },

  // Security Checkpoints to Duty Free Areas
  { from: 'Security_1', to: 'DutyFree_West', distance: 70, type: 'security' },
  { from: 'Security_2', to: 'DutyFree_West', distance: 120, type: 'security' },
  { from: 'Security_2', to: 'DutyFree_Center', distance: 80, type: 'security' },
  { from: 'Security_3', to: 'DutyFree_Center', distance: 80, type: 'security' },
  { from: 'Security_3', to: 'DutyFree_East', distance: 120, type: 'security' },
  { from: 'Security_4', to: 'DutyFree_East', distance: 70, type: 'security' },

  // Connections within Duty Free Areas (Moving Walkways included)
  { from: 'DutyFree_West', to: 'DutyFree_Center', distance: 280, type: 'moving_walk' },
  { from: 'DutyFree_Center', to: 'DutyFree_East', distance: 280, type: 'moving_walk' },
  
  // Transit Security (for Transit passengers Oz361 demo)
  // Connects Gates directly back to Transfer Security then to Duty Free
  { from: 'Gate_5', to: 'Transit_Security_West', distance: 250, type: 'walk' },
  { from: 'Gate_18', to: 'Transit_Security_West', distance: 60, type: 'walk' },
  { from: 'Transit_Security_West', to: 'DutyFree_West', distance: 40, type: 'security' },
  
  { from: 'Gate_42', to: 'Transit_Security_East', distance: 120, type: 'walk' },
  { from: 'Transit_Security_East', to: 'DutyFree_East', distance: 50, type: 'security' },

  // Duty Free Zone to Gates (West Side)
  { from: 'DutyFree_West', to: 'Gate_5', distance: 150, type: 'moving_walk' },
  { from: 'DutyFree_West', to: 'Gate_12', distance: 80, type: 'walk' },
  { from: 'DutyFree_West', to: 'Gate_18', distance: 80, type: 'walk' },

  // Duty Free Zone to Gates (Center Area)
  { from: 'DutyFree_Center', to: 'Gate_24', distance: 80, type: 'walk' },
  { from: 'DutyFree_Center', to: 'Gate_30', distance: 80, type: 'walk' },
  { from: 'DutyFree_Center', to: 'Gate_35', distance: 140, type: 'walk' },

  // Duty Free Zone to Gates (East Side)
  { from: 'DutyFree_East', to: 'Gate_42', distance: 80, type: 'walk' },
  { from: 'DutyFree_East', to: 'Gate_48', distance: 150, type: 'moving_walk' },

  // Lounges (4F) - Stairs, Escalator, and Elevators
  { from: 'DutyFree_West', to: 'Lounge_West', distance: 40, type: 'stairs' },
  { from: 'DutyFree_West', to: 'Lounge_West', distance: 40, type: 'escalator' },
  { from: 'DutyFree_West', to: 'Lounge_West', distance: 40, type: 'elevator' },
  
  { from: 'DutyFree_East', to: 'Lounge_East', distance: 40, type: 'stairs' },
  { from: 'DutyFree_East', to: 'Lounge_East', distance: 40, type: 'escalator' },
  { from: 'DutyFree_East', to: 'Lounge_East', distance: 40, type: 'elevator' },

  // T1 Center to Shuttle Train (Descent B1)
  { from: 'DutyFree_Center', to: 'Shuttle_T1_Center', distance: 100, type: 'escalator' },
  { from: 'DutyFree_Center', to: 'Shuttle_T1_Center', distance: 100, type: 'elevator' },
  { from: 'DutyFree_Center', to: 'Shuttle_T1_Center', distance: 100, type: 'stairs' },

  // Shuttle Train Ride (B1: T1 Station -> Concourse Station)
  { from: 'Shuttle_T1_Center', to: 'Shuttle_Concourse', distance: 900, type: 'shuttle_train' },

  // Concourse Station to Concourse Gates (Ascent 3F)
  { from: 'Shuttle_Concourse', to: 'Gate_115', distance: 100, type: 'escalator' },
  { from: 'Shuttle_Concourse', to: 'Gate_115', distance: 100, type: 'elevator' },
  { from: 'Shuttle_Concourse', to: 'Gate_123', distance: 100, type: 'escalator' },
  { from: 'Shuttle_Concourse', to: 'Gate_123', distance: 100, type: 'elevator' },

  // Concourse gates connections (Moving walkways)
  { from: 'Gate_115', to: 'Gate_106', distance: 130, type: 'moving_walk' },
  { from: 'Gate_123', to: 'Gate_128', distance: 140, type: 'moving_walk' },
  { from: 'Gate_115', to: 'Gate_123', distance: 200, type: 'moving_walk' }
];

// Bidirectional support helper - adds reverse edges to the adj list
function buildAdjacencyList() {
  const adj = {};
  for (const nodeId in airportNodes) {
    adj[nodeId] = [];
  }
  
  airportEdges.forEach(edge => {
    // Add forward edge
    adj[edge.from].push({ to: edge.to, distance: edge.distance, type: edge.type });
    // Add backward edge (most airport paths are two-way, security check is one-way but we allow bidirectional search for ease, except we can simulate security checkpoints as normal path flow)
    // To make pathfinding logic simple, we permit bidirectional travel but keep routing intuitive.
    adj[edge.to].push({ to: edge.from, distance: edge.distance, type: edge.type });
  });
  
  return adj;
}

const adjacencyList = buildAdjacencyList();

// Dijkstra pathfinding algorithm
// routeType: 'fast' (moving walkway priority), 'shortest' (pure distance), 'disabled' (no stairs/escalators), 'transit' (transfer desk path preferred)
function calculatePath(startId, endId, routeType = 'shortest') {
  if (!airportNodes[startId] || !airportNodes[endId]) return null;

  const distances = {};
  const previous = {};
  const pq = []; // Priority queue simple array sorted by cost

  for (const nodeId in airportNodes) {
    distances[nodeId] = Infinity;
    previous[nodeId] = null;
  }

  distances[startId] = 0;
  pq.push({ id: startId, cost: 0 });

  while (pq.length > 0) {
    // Sort and get lowest cost node
    pq.sort((a, b) => a.cost - b.cost);
    const curr = pq.shift();
    const currNodeId = curr.id;

    if (currNodeId === endId) break;
    if (curr.cost > distances[currNodeId]) continue;

    const neighbors = adjacencyList[currNodeId] || [];
    for (const neighbor of neighbors) {
      const { to: nextNodeId, distance, type: edgeType } = neighbor;

      // Filter check for disabled/mobility-impaired path:
      // Exclude 'stairs' and 'escalator' edges. Only allow standard walking, moving walk, elevator, and shuttle train.
      if (routeType === 'disabled' && (edgeType === 'stairs' || edgeType === 'escalator')) {
        continue;
      }

      // Calculate weight based on path type and chosen preference
      let weight = distance;

      if (routeType === 'fast') {
        if (edgeType === 'moving_walk') {
          // Moving walkways are 2.5x faster, so cost/weight is reduced
          weight = distance * 0.4;
        } else if (edgeType === 'shuttle_train') {
          // Shuttle trains travel very fast, reduce time weight drastically
          weight = distance * 0.2;
        } else if (edgeType === 'escalator') {
          weight = distance * 0.7; // slightly faster than walking/stairs
        }
      } else if (routeType === 'transit') {
        // For transits, passing through Transit Security is highly encouraged (give discount, or avoid normal security)
        if (edgeType === 'security' && (currNodeId.includes('Transit') || nextNodeId.includes('Transit'))) {
          weight = distance * 0.5; // favor transfer desk checkpoints
        }
      }

      const altCost = distances[currNodeId] + weight;
      if (altCost < distances[nextNodeId]) {
        distances[nextNodeId] = altCost;
        previous[nextNodeId] = currNodeId;
        pq.push({ id: nextNodeId, cost: altCost });
      }
    }
  }

  // Backtrack to assemble path list
  if (distances[endId] === Infinity) return null; // path not found

  const path = [];
  let currId = endId;
  while (currId !== null) {
    path.unshift(currId);
    currId = previous[currId];
  }

  // Calculate actual walking distance
  let totalDistance = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const fromId = path[i];
    const toId = path[i + 1];
    const edge = airportEdges.find(e => 
      (e.from === fromId && e.to === toId) || (e.from === toId && e.to === fromId)
    );
    if (edge) {
      totalDistance += edge.distance;
    }
  }

  // Estimate walking/travel time in minutes (avg walking speed 1.2 m/s = ~72 m/min)
  // We compute based on edge types in the path
  let totalMinutes = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const fromId = path[i];
    const toId = path[i + 1];
    const edge = airportEdges.find(e => 
      (e.from === fromId && e.to === toId) || (e.from === toId && e.to === fromId)
    );
    
    if (edge) {
      const dist = edge.distance;
      if (edge.type === 'moving_walk') {
        // walking on moving walk is faster (2.2 m/s) -> ~130 m/min
        totalMinutes += dist / 130;
      } else if (edge.type === 'shuttle_train') {
        // Shuttle train ride is approx 3 minutes including wait
        totalMinutes += 3;
      } else if (edge.type === 'security') {
        // security checks take time (estimate 5-10 minutes, but we simplify to 3 mins for demo)
        totalMinutes += 3;
      } else if (edge.type === 'escalator' || edge.type === 'elevator') {
        // vertically changing floors takes time, say 1 minute
        totalMinutes += 1;
      } else {
        // normal walking: ~70 m/min
        totalMinutes += dist / 70;
      }
    }
  }
  
  totalMinutes = Math.ceil(totalMinutes);

  return {
    path,
    distance: totalDistance,
    time: totalMinutes
  };
}

// Generate instruction steps depending on translation language
function generateDirections(path, lang) {
  const steps = [];
  
  for (let i = 0; i < path.length - 1; i++) {
    const fromNode = airportNodes[path[i]];
    const toNode = airportNodes[path[i + 1]];
    const edge = airportEdges.find(e => 
      (e.from === fromNode.id && e.to === toNode.id) || (e.from === toNode.id && e.to === fromNode.id)
    );

    let fromName = fromNode.nameKo;
    let toName = toNode.nameKo;
    if (lang === 'en') {
      fromName = fromNode.nameEn;
      toName = toNode.nameEn;
    } else if (lang === 'zh_cn') {
      fromName = fromNode.nameZh;
      toName = toNode.nameZh;
    } else if (lang === 'zh_tw') {
      fromName = fromNode.nameZh; // fallback or we can use same Chinese
      toName = toNode.nameZh;
    }

    let action = '';
    if (edge) {
      if (edge.type === 'security') {
        action = window.translations[lang].nav_security;
      } else if (edge.type === 'moving_walk') {
        action = window.translations[lang].nav_moving_walk;
      } else if (edge.type === 'shuttle_train') {
        action = window.translations[lang].nav_shuttle_train;
      } else if (edge.type === 'escalator' || edge.type === 'elevator' || edge.type === 'stairs') {
        action = `${window.translations[lang].nav_elevator} (${fromName} → ${toName})`;
      } else {
        // standard walk direction
        action = `${toName} 방면으로 이동하세요`;
        if (lang === 'en') action = `Walk towards ${toName}`;
        else if (lang.startsWith('zh')) action = `朝 ${toName} 方向步行`;
      }
    }

    steps.push({
      from: fromNode.id,
      to: toNode.id,
      instruction: `${action} (${edge ? edge.distance : 0}m)`
    });
  }

  return steps;
}

// Render the interactive SVG map in the container
function drawAirportMap(svgElement, pathData = null) {
  const width = 1000;
  const height = 500;
  
  // Set viewbox
  svgElement.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svgElement.innerHTML = ''; // clear

  // Create defs for marker arrows, patterns, gradients
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 2 L 10 5 L 0 8 z" fill="#0077b6"/>
    </marker>
    <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0f7fc"/>
      <stop offset="100%" stop-color="#e2eef8"/>
    </linearGradient>
  `;
  svgElement.appendChild(defs);

  // Background rect
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bg.setAttribute('width', '100%');
  bg.setAttribute('height', '100%');
  bg.setAttribute('fill', 'url(#bg-grad)');
  bg.setAttribute('rx', '15');
  svgElement.appendChild(bg);

  // Draw Terminal Structure Outline (ICN T1 crescent style layout)
  // Main departure building layout (large rectangle/arc at the bottom, gate wings stretching out)
  const terminalOutline = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  // Drawing a stylized floor plan outline for T1
  terminalOutline.setAttribute('d', 'M 30,380 L 970,380 L 970,320 L 880,320 L 880,200 L 930,200 L 930,150 L 800,150 L 800,200 L 840,200 L 840,260 L 160,260 L 160,200 L 200,200 L 200,150 L 70,150 L 70,200 L 120,200 L 120,320 L 30,320 Z');
  terminalOutline.setAttribute('fill', '#ffffff');
  terminalOutline.setAttribute('stroke', '#cbd5e1');
  terminalOutline.setAttribute('stroke-width', '2');
  svgElement.appendChild(terminalOutline);

  // Draw Concourse (탑승동) layout at the top
  const concourseOutline = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  concourseOutline.setAttribute('x', '200');
  concourseOutline.setAttribute('y', '20');
  concourseOutline.setAttribute('width', '600');
  concourseOutline.setAttribute('height', '60');
  concourseOutline.setAttribute('rx', '8');
  concourseOutline.setAttribute('fill', '#ffffff');
  concourseOutline.setAttribute('stroke', '#cbd5e1');
  concourseOutline.setAttribute('stroke-width', '2');
  svgElement.appendChild(concourseOutline);

  // Shuttle Train rail tracks representation
  const track = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  track.setAttribute('x1', '480');
  track.setAttribute('y1', '120');
  track.setAttribute('x2', '480');
  track.setAttribute('y2', '40');
  track.setAttribute('stroke', '#94a3b8');
  track.setAttribute('stroke-width', '4');
  track.setAttribute('stroke-dasharray', '5,5');
  svgElement.appendChild(track);

  // Draw Edges (Path Network)
  airportEdges.forEach(edge => {
    const fromNode = airportNodes[edge.from];
    const toNode = airportNodes[edge.to];
    
    if (fromNode && toNode) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', fromNode.x);
      line.setAttribute('y1', fromNode.y);
      line.setAttribute('x2', toNode.x);
      line.setAttribute('y2', toNode.y);
      
      // Styling based on edge type
      if (edge.type === 'moving_walk') {
        line.setAttribute('stroke', '#38bdf8'); // light cyan/blue
        line.setAttribute('stroke-width', '3');
        line.setAttribute('stroke-dasharray', '4,2');
      } else if (edge.type === 'shuttle_train') {
        line.setAttribute('stroke', '#818cf8'); // purple-indigo
        line.setAttribute('stroke-width', '4');
      } else if (edge.type === 'security') {
        line.setAttribute('stroke', '#f87171'); // coral red
        line.setAttribute('stroke-width', '2.5');
      } else if (edge.type === 'escalator' || edge.type === 'elevator') {
        line.setAttribute('stroke', '#fbbf24'); // amber
        line.setAttribute('stroke-width', '2.5');
        line.setAttribute('stroke-dasharray', '2,2');
      } else {
        line.setAttribute('stroke', '#e2e8f0'); // standard walk path
        line.setAttribute('stroke-width', '1.5');
      }
      svgElement.appendChild(line);
    }
  });

  // Draw Highlighted Route Path (if search path exists)
  if (pathData && pathData.path && pathData.path.length > 0) {
    const pathPoints = pathData.path;
    
    for (let i = 0; i < pathPoints.length - 1; i++) {
      const fromNode = airportNodes[pathPoints[i]];
      const toNode = airportNodes[pathPoints[i + 1]];
      
      if (fromNode && toNode) {
        const routeLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        routeLine.setAttribute('x1', fromNode.x);
        routeLine.setAttribute('y1', fromNode.y);
        routeLine.setAttribute('x2', toNode.x);
        routeLine.setAttribute('y2', toNode.y);
        routeLine.setAttribute('stroke', '#0284c7'); // Rich Sky Blue
        routeLine.setAttribute('stroke-width', '5.5');
        routeLine.setAttribute('stroke-linecap', 'round');
        
        // Animated dash array to show direction
        routeLine.classList.add('active-route-segment');
        
        // Add animated path effect
        const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        animate.setAttribute('attributeName', 'stroke-dashoffset');
        animate.setAttribute('values', '20;0');
        animate.setAttribute('dur', '1.5s');
        animate.setAttribute('repeatCount', 'indefinite');
        
        routeLine.setAttribute('stroke-dasharray', '8,4');
        routeLine.appendChild(animate);
        
        svgElement.appendChild(routeLine);
      }
    }
  }

  // Draw Nodes
  for (const nodeId in airportNodes) {
    const node = airportNodes[nodeId];
    
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('id', `node-group-${node.id}`);
    group.classList.add('map-node-element');
    group.style.cursor = 'pointer';
    
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', node.x);
    circle.setAttribute('cy', node.y);
    
    // Size and color based on node type
    let r = 8;
    let fill = '#ffffff';
    let stroke = '#64748b';
    let strokeWidth = '2';
    
    if (node.type === 'gate') {
      r = 10;
      fill = '#0f172a'; // dark slate
      stroke = '#38bdf8';
      strokeWidth = '2.5';
    } else if (node.type === 'checkin') {
      r = 9;
      fill = '#e0f2fe'; // sky light
      stroke = '#0284c7';
      strokeWidth = '2';
    } else if (node.type === 'security') {
      r = 8;
      fill = '#fee2e2'; // red light
      stroke = '#ef4444';
      strokeWidth = '2';
    } else if (node.type === 'train') {
      r = 9;
      fill = '#e0e7ff'; // indigo light
      stroke = '#6366f1';
      strokeWidth = '2';
    } else if (node.type === 'lounge') {
      r = 8;
      fill = '#fef3c7'; // amber light
      stroke = '#d97706';
      strokeWidth = '2';
    }
    
    circle.setAttribute('r', r);
    circle.setAttribute('fill', fill);
    circle.setAttribute('stroke', stroke);
    circle.setAttribute('stroke-width', strokeWidth);
    
    // Hover animation triggers and click events
    circle.addEventListener('mouseover', () => {
      circle.setAttribute('r', r + 3);
      circle.setAttribute('stroke-width', parseFloat(strokeWidth) + 1.5);
    });
    
    circle.addEventListener('mouseout', () => {
      circle.setAttribute('r', r);
      circle.setAttribute('stroke-width', strokeWidth);
    });

    circle.addEventListener('click', () => {
      if (typeof window.onMapNodeClick === 'function') {
        window.onMapNodeClick(node.id);
      }
    });

    group.appendChild(circle);

    // Node label (Only gates and checkins for clarity, others on hover or small dot)
    if (node.type === 'gate' || node.type === 'checkin') {
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', node.x);
      label.setAttribute('y', node.y - 14);
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('font-size', '10px');
      label.setAttribute('font-weight', 'bold');
      label.setAttribute('fill', '#334155');
      
      // Label text
      const name = node.id.replace('Gate_', 'G').replace('Checkin_', 'C-');
      label.textContent = name;
      group.appendChild(label);
    }
    
    // Add tooltip title for mouseover
    const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    title.textContent = `${node.nameKo} (${node.nameEn})`;
    group.appendChild(title);

    svgElement.appendChild(group);
  }

  // Draw Current Location Marker (if set)
  if (window.currentLocationNode && airportNodes[window.currentLocationNode]) {
    const currNode = airportNodes[window.currentLocationNode];
    
    const markerGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    markerGroup.setAttribute('id', 'current-location-marker');
    
    // Pulsing circle
    const pulseCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    pulseCircle.setAttribute('cx', currNode.x);
    pulseCircle.setAttribute('cy', currNode.y);
    pulseCircle.setAttribute('r', '18');
    pulseCircle.setAttribute('fill', '#0284c7');
    pulseCircle.setAttribute('fill-opacity', '0.3');
    
    const animatePulse = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
    animatePulse.setAttribute('attributeName', 'r');
    animatePulse.setAttribute('values', '10;22;10');
    animatePulse.setAttribute('dur', '2s');
    animatePulse.setAttribute('repeatCount', 'indefinite');
    pulseCircle.appendChild(animatePulse);
    markerGroup.appendChild(pulseCircle);
    
    // Inner Pin
    const pin = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    pin.setAttribute('cx', currNode.x);
    pin.setAttribute('cy', currNode.y);
    pin.setAttribute('r', '6');
    pin.setAttribute('fill', '#0284c7');
    pin.setAttribute('stroke', '#ffffff');
    pin.setAttribute('stroke-width', '2');
    markerGroup.appendChild(pin);
    
    svgElement.appendChild(markerGroup);
  }
}

// Global exposure
window.airportNodes = airportNodes;
window.airportEdges = airportEdges;
window.calculatePath = calculatePath;
window.generateDirections = generateDirections;
window.drawAirportMap = drawAirportMap;
window.currentLocationNode = null; // initialized as null
