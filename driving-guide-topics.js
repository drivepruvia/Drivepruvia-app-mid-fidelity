(() => {
  const groups = {
    "Vehicle & setup": [
      "Approaching the vehicle safely","Vehicle walk-around","Tire pressure","Tire tread and damage","Fluid leaks","Seat position","Head restraint","Seat belts","Mirror setup","Blind-spot reduction","Dashboard warnings","Headlights","Wipers and defogger","Automatic transmission","Manual transmission","Parking brake","Anti-lock brakes (ABS)","Traction and stability control","Backup-camera limitations","Driver-assistance limitations"
    ],
    "Vehicle control": [
      "Starting the vehicle","Securing the vehicle","Moving from a stop","Smooth acceleration","Smooth stops","Emergency braking","Steering hand position","Push-pull steering","Low-speed sharp turns","Left reference point","Right reference point","Front reference point","Rear reference point","Lane position","Speed control","Curves","Straight-line backing","Backing while turning"
    ],
    "Observation & decisions": [
      "Looking 15–20 seconds ahead","Mirror-check routine","Blind-spot checks","Commentary driving","Intended path of travel","Intersection scanning","Safe gap selection","Following distance","Space cushions","Escape paths","Signs by shape and color","Pavement markings","Traffic-light decisions","Green-light checks","Railroad crossings","School zones","Stopped school buses"
    ],
    "Turns & intersections": [
      "Right turns from a stop","Right turns in traffic","Left turns from a stop","Protected left turns","Unprotected left turns","Multi-lane turns","Turning into the correct lane","Stop-sign intersections","Yield-controlled intersections","Uncontrolled intersections","Roundabouts","Two-point turns","Three-point turns","Five-point turns","Legal U-turns","Safe U-turn technique"
    ],
    "Parking & maneuvers": [
      "Angle parking","Exiting an angle space","Perpendicular parking","Exiting a perpendicular space","Parallel parking","Exiting a parallel space","Parking uphill with a curb","Parking downhill with a curb","Parking without a curb","Parking-lot pedestrians"
    ],
    "Road environments": [
      "Quiet residential roads","Light-traffic roads","Rural highways","Two-lane highways","Multi-lane roads","Lane changes","Passing","Being passed","Managing tailgaters","City traffic","Pedestrians","Parked vehicles","Bicycles","Motorcycles","Large trucks","Transit buses","Emergency vehicles","Work zones","Expressway entrance ramps","Acceleration and merging","Expressway lane selection","Expressway exits"
    ],
    "Weather & visibility": [
      "Night-driving fundamentals","Headlight range","Overdriving headlights","Oncoming-headlight glare","Dawn and sunset glare","Heavy rain","Standing water","Hydroplaning","Fog","Smoke","Snow","Ice","Strong wind","Truck buffeting","Hot-weather vehicle checks","Cold-weather vehicle checks","Gravel roads","Mud and wet leaves","Low-traction surfaces"
    ],
    "Emergencies": [
      "Emergency straight-line braking","Braking in a curve","Skid recognition","Skid recovery","Off-road recovery","Tire failure","Brake failure","Stuck accelerator","Engine overheating","Warning lights while driving","Head-on crash avoidance","Rear-end crash avoidance","Side-impact crash avoidance","After a crash","Approaching emergency vehicle"
    ],
    "Teen safety": [
      "Phone distraction","Navigation distraction","Passenger distraction","Speeding","Too fast for conditions","Drowsy driving","Alcohol impairment","Cannabis impairment","Medication and driving","Seat-belt habits","Nighttime restrictions","Passenger restrictions","Emotional driving","Aggressive driving","When not to drive"
    ],
    "Parent coaching": [
      "Set a calm tone","Direction before action","Short coaching language","Commentary-driving prompts","Immediate feedback","Delayed feedback","Demonstrate then coach","Reduce help gradually","Repeated mistakes","When a parent should intervene","Choose a practice environment","Plan a 30-minute Drive","Plan a 45-minute Drive","Plan a 60-minute Drive","Debrief without blame","Parent-teen driving agreement"
    ],
    "Road test & licensing": [
      "State permit requirements","Supervised-driving requirements","Required documents","Test vehicle readiness","What examiners observe","Road-test maneuvers","Automatic-fail safety errors","Practice-test route","Test-day preparation","Driving-hour affidavit","Driving-log readiness"
    ]
  };

  const meta = {
    "Vehicle & setup": ["◉", "Recommended"], "Vehicle control": ["◫", "Required"],
    "Observation & decisions": ["◎", "Required"], "Turns & intersections": ["↩", "Required"],
    "Parking & maneuvers": ["P", "Required"], "Road environments": ["⇢", "Required"],
    "Weather & visibility": ["☂", "Optional"], "Emergencies": ["!", "Optional"],
    "Teen safety": ["◇", "Recommended"], "Parent coaching": ["◌", "Recommended"],
    "Road test & licensing": ["✓", "Required"]
  };

  const topics = Object.entries(groups).flatMap(([category, names]) => names.map((title, index) => ({
    id: `${category}-${index}`, title, category, icon: meta[category][0], importance: meta[category][1],
    minutes: 3 + ((title.length + index) % 7), roadTest: category === "Road test & licensing" || ["Turns & intersections","Parking & maneuvers","Vehicle control"].includes(category)
  })));
  window.DRIVING_TOPICS = topics;

  const oldGo = window.go;
  window.go = (name, tabs) => oldGo(name === "learn" ? "guide3" : name, tabs);

  const root = document.querySelector('[data-screen="guide3"]');
  if (!root) return;
  root.innerHTML = `<div class="top"><div><div class="eyebrow">Guide</div><h1>Learn to drive—and coach</h1></div><button class="chip" data-saved-shortcut>♡ Saved</button></div>
    <input class="field" data-topic-search placeholder="Search turns, parking, rain, coaching…">
    <h2>Browse series</h2><div class="grid2">
      <button class="option series" data-series-card="core"><span><span class="tag required">Required</span><br><b>Core driving</b><br><span class="small">Control, turns, lanes, parking</span></span></button>
      <button class="option series" data-series-card="test"><span><span class="tag">Test prep</span><br><b>Road test</b><br><span class="small">Skills, scoring, test-day prep</span></span></button>
      <button class="option series" data-series-card="coach"><span><span class="tag">For parents</span><br><b>Coach better</b><br><span class="small">Language, feedback, confidence</span></span></button>
      <button class="option series" data-series-card="conditions"><span><span class="tag optional">Optional</span><br><b>Weather & emergencies</b><br><span class="small">Rain, snow, glare, crashes</span></span></button>
    </div>
    <div class="row between"><h2>Topics</h2><details style="margin:0;padding:0;border:0"><summary class="btn soft" aria-label="Filter topics">☷</summary><div class="card" style="position:absolute;right:18px;z-index:20;width:300px;max-width:calc(100% - 36px)"><h3>Series</h3>
      <label class="step"><input type="checkbox" data-series value="core"> Core driving</label><label class="step"><input type="checkbox" data-series value="test"> Road test</label><label class="step"><input type="checkbox" data-series value="coach"> Parent coaching</label><label class="step"><input type="checkbox" data-series value="conditions"> Weather & emergencies</label>
      <h3 style="margin-top:14px">Importance</h3><label class="step"><input type="checkbox" data-importance value="Required"> Required</label><label class="step"><input type="checkbox" data-importance value="Recommended"> Recommended</label><label class="step"><input type="checkbox" data-importance value="Optional"> Optional</label><label class="step"><input type="checkbox" data-saved-only> Saved only</label>
    </div></details></div>
    <p class="small" data-topic-count>Showing 0 results</p><div class="grid2" data-topic-grid></div><div class="small" data-topic-sentinel style="text-align:center;padding:22px">Loading topics…</div>`;
  const grid = root.querySelector('[data-topic-grid]');
  const count = root.querySelector('[data-topic-count]');
  const search = root.querySelector('[data-topic-search]');
  const sentinel = root.querySelector('[data-topic-sentinel]');
  let shown = 0;
  let filtered = [];
  const savedIds = new Set();

  const selectedSeries = () => [...root.querySelectorAll('[data-series]:checked')].map(x => x.value);
  const selectedImportance = () => [...root.querySelectorAll('[data-importance]:checked')].map(x => x.value);
  const escapeHtml = value => value.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const inSeries = (topic, series) => series === 'test' ? topic.roadTest : series === 'coach' ? topic.category === 'Parent coaching' : series === 'conditions' ? ['Weather & visibility','Emergencies'].includes(topic.category) : !['Parent coaching','Weather & visibility','Emergencies','Road test & licensing'].includes(topic.category);

  function topicCard(topic) {
    return `<article class="topic" data-id="${escapeHtml(topic.id)}">
      <button class="save" aria-label="Save ${escapeHtml(topic.title)}">♡</button>
      <button class="topic-open" aria-label="Open ${escapeHtml(topic.title)}">
        <div class="thumb">${topic.icon}</div><div class="body"><span class="tag ${topic.importance === 'Required' ? 'required' : topic.importance === 'Optional' ? 'optional' : ''}">${topic.importance}</span>
        <h3>${escapeHtml(topic.title)}</h3><p>${topic.minutes} min · ${escapeHtml(topic.category)}</p></div>
      </button></article>`;
  }

  function renderMore() {
    const next = filtered.slice(shown, shown + 16);
    grid.insertAdjacentHTML('beforeend', next.map(topicCard).join(''));
    shown += next.length;
    count.textContent = `Showing ${shown} of ${filtered.length} results`;
    sentinel.textContent = shown < filtered.length ? "Scroll for more" : filtered.length ? "All topics loaded" : "No matching topics";
    grid.querySelectorAll('.save:not([data-ready])').forEach(button => {
      button.dataset.ready = 'true';
      button.addEventListener('click', event => { event.stopPropagation(); const id = button.closest('.topic').dataset.id; savedIds.has(id) ? savedIds.delete(id) : savedIds.add(id); button.textContent = savedIds.has(id) ? '♥' : '♡'; });
    });
    grid.querySelectorAll('.topic-open:not([data-ready])').forEach(button => {
      button.dataset.ready = 'true';
      button.addEventListener('click', () => window.go('topic'));
    });
  }

  function apply() {
    const query = search.value.trim().toLowerCase();
    const series = selectedSeries();
    const importance = selectedImportance();
    const savedOnly = root.querySelector('[data-saved-only]').checked;
    filtered = topics.filter(topic => (!query || `${topic.title} ${topic.category}`.toLowerCase().includes(query)) && (!series.length || series.some(value => inSeries(topic, value))) && (!importance.length || importance.includes(topic.importance)) && (!savedOnly || savedIds.has(topic.id)));
    grid.innerHTML = '';
    shown = 0;
    renderMore();
  }

  search.addEventListener('input', apply);
  root.querySelectorAll('[data-series],[data-importance],[data-saved-only]').forEach(input => input.addEventListener('change', apply));
  root.querySelectorAll('[data-series-card]').forEach(button => button.addEventListener('click', () => { const input = root.querySelector(`[data-series][value="${button.dataset.seriesCard}"]`); input.checked = !input.checked; button.classList.toggle('selected', input.checked); apply(); }));
  root.querySelector('[data-saved-shortcut]').addEventListener('click', () => { const input = root.querySelector('[data-saved-only]'); input.checked = !input.checked; apply(); });
  new IntersectionObserver(entries => { if (entries[0].isIntersecting && shown < filtered.length) renderMore(); }, {rootMargin:'300px'}).observe(sentinel);
  apply();
})();
