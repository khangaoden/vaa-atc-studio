// VAA ATC Studio — Logic tương tác cho Dashboard, 12 Units Aviation English, Drill NATO & METAR, và PDF Cục bộ

const ICAO_TERMS = [
  { code: 'QNH', full: 'Altimeter Sub-scale Setting (Mean Sea Level)', vi: 'Khí áp mực nước biển trung bình (đọc độ cao Altitude)', cat: 'weather' },
  { code: 'QFE', full: 'Atmospheric Pressure at Aerodrome Elevation', vi: 'Khí áp tại cao trình sân bay (đọc chiều cao Height)', cat: 'weather' },
  { code: 'CAVOK', full: 'Ceiling And Visibility OK', vi: 'Tầm nhìn >= 10 km, không mây dưới 5,000 ft, không thời tiết nguy hiểm', cat: 'weather' },
  { code: 'ATIS', full: 'Automatic Terminal Information Service', vi: 'Dịch vụ phát thanh thông tin sân bay tự động (Alpha, Bravo...)', cat: 'weather' },
  { code: 'METAR', full: 'Aerodrome Routine Meteorological Report', vi: 'Bản tin quan trắc thời tiết thường kỳ tại sân bay', cat: 'weather' },
  { code: 'RVR', full: 'Runway Visual Range', vi: 'Tầm nhìn đường băng', cat: 'weather' },
  { code: 'FIR', full: 'Flight Information Region', vi: 'Vùng thông báo bay (vd: Hồ Chí Minh FIR, Hà Nội FIR)', cat: 'airspace' },
  { code: 'TMA', full: 'Terminal Control Area', vi: 'Vùng kiểm soát tiếp cận', cat: 'airspace' },
  { code: 'CTR', full: 'Control Zone', vi: 'Vùng kiểm soát tại sân', cat: 'airspace' },
  { code: 'RWY', full: 'Runway', vi: 'Đường cất hạ cánh (Đường băng)', cat: 'airspace' },
  { code: 'TWY', full: 'Taxiway', vi: 'Đường lăn', cat: 'airspace' },
  { code: 'SID', full: 'Standard Instrument Departure', vi: 'Phương thức khởi hành bằng thiết bị tiêu chuẩn', cat: 'airspace' },
  { code: 'STAR', full: 'Standard Instrument Arrival', vi: 'Phương thức đến bằng thiết bị tiêu chuẩn', cat: 'airspace' },
  { code: 'ILS', full: 'Instrument Landing System', vi: 'Hệ thống hạ cánh bằng thiết bị (LOC + GP)', cat: 'airspace' },
  { code: 'VFR / IFR', full: 'Visual / Instrument Flight Rules', vi: 'Quy tắc bay bằng mắt / Quy tắc bay bằng thiết bị', cat: 'airspace' },
  { code: 'FL', full: 'Flight Level', vi: 'Mực bay (tính theo khí áp chuẩn 1013.2 hPa, vd: FL350)', cat: 'airspace' },
  { code: 'SQUAWK', full: 'SSR Transponder Code', vi: 'Mã phát đáp radar thứ cấp (4 chữ số hệ 0-7)', cat: 'comms' },
  { code: 'READBACK', full: 'Pilot Confirmation of Clearance', vi: 'Phi công đọc lại huấn lệnh để KSV kiểm tra (Hearback)', cat: 'comms' },
  { code: 'WILCO', full: 'Will Comply', vi: 'Đã hiểu và sẽ thực hiện đúng huấn lệnh', cat: 'comms' },
  { code: 'ROGER', full: 'I Have Received All of Your Last Transmission', vi: 'Đã nhận đủ thông tin vừa phát (không dùng thay cho Readback)', cat: 'comms' },
  { code: 'PAN-PAN', full: 'Urgency Signal', vi: 'Tín hiệu khẩn cấp (mức độ thấp hơn Mayday)', cat: 'comms' },
  { code: 'MAYDAY', full: 'Distress Signal', vi: 'Tín hiệu cấp cứu (nguy hiểm nghiêm trọng, cần trợ giúp tức thì)', cat: 'comms' },
  { code: 'GO AROUND', full: 'Missed Approach / Abort Landing', vi: 'Bay vòng lại, hủy tiếp cận hạ cánh', cat: 'comms' },
  { code: 'HOLD SHORT', full: 'Stop Before Specified Point/Runway', vi: 'Dừng lại trước điểm quy định / không xâm nhập đường băng', cat: 'comms' }
];

const VN_AIRPORTS = [
  { code: 'VVNB', full: 'Noi Bai International Airport', vi: 'Sân bay Quốc tế Nội Bài (Hà Nội) — IATA: HAN', cat: 'airspace' },
  { code: 'VVTS', full: 'Tan Son Nhat International Airport', vi: 'Sân bay Quốc tế Tân Sơn Nhất (TP.HCM) — IATA: SGN', cat: 'airspace' },
  { code: 'VVDN', full: 'Da Nang International Airport', vi: 'Sân bay Quốc tế Đà Nẵng — IATA: DAD', cat: 'airspace' },
  { code: 'VVCR', full: 'Cam Ranh International Airport', vi: 'Sân bay Quốc tế Cam Ranh — IATA: CXR', cat: 'airspace' },
  { code: 'VVPQ', full: 'Phu Quoc International Airport', vi: 'Sân bay Quốc tế Phú Quốc — IATA: PQC', cat: 'airspace' },
  { code: 'VVCT', full: 'Can Tho International Airport', vi: 'Sân bay Quốc tế Cần Thơ — IATA: VCA', cat: 'airspace' }
];

const NATO_MAP = {
  A: 'Alfa', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot',
  G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima',
  M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo',
  S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray',
  Y: 'Yankee', Z: 'Zulu'
};

const ICAO_NUMBERS = {
  '0': 'Zero', '1': 'Wun', '2': 'Too', '3': 'Tree', '4': 'Fow-er',
  '5': 'Fife', '6': 'Six', '7': 'Sev-en', '8': 'Ait', '9': 'Nin-er', '.': 'Day-see-mal'
};

const ICAO_TTS_NUMBERS = {
  '0': 'zero', '1': 'one', '2': 'two', '3': 'tree', '4': 'four',
  '5': 'fife', '6': 'six', '7': 'seven', '8': 'eight', '9': 'niner', '.': 'decimal'
};

const NATO_TTS_MAP = {
  ...NATO_MAP,
  A: 'Alpha',
  J: 'Juliet'
};

const METAR_SAMPLES = [
  {
    name: 'VVTS — Tân Sơn Nhất (TP.HCM)',
    raw: 'METAR VVTS 180230Z 24008KT 9999 FEW020 SCT045 31/24 Q1011 NOSIG',
    items: [
      ['180230Z', 'Ngày 18 trong tháng, lúc 02:30 UTC (Zulu)'],
      ['24008KT', 'Gió từ hướng 240°, tốc độ 8 knots'],
      ['9999', 'Tầm nhìn ngang >= 10 km'],
      ['FEW020 SCT045', 'Mây ít ở 2,000 ft, rải rác ở 4,500 ft'],
      ['31/24', 'Nhiệt độ 31°C / Điểm sương 24°C'],
      ['Q1011 NOSIG', 'Khí áp QNH 1011 hPa, không thay đổi đáng kể']
    ]
  },
  {
    name: 'VVNB — Nội Bài (Hà Nội)',
    raw: 'METAR VVNB 180300Z 11012G20KT 3000 -RA BR BKN012 OVC025 19/18 Q1018 TEMPO 1500 TSRA',
    items: [
      ['11012G20KT', 'Gió 110°, 12 knots giật 20 knots (Gust)'],
      ['3000 -RA BR', 'Tầm nhìn 3,000 m, mưa nhẹ (-RA) và mù ẩm (BR)'],
      ['BKN012 OVC025', 'Mây nhiều 1,200 ft, u ám hoàn toàn 2,500 ft'],
      ['Q1018', 'Khí áp QNH 1018 hPa'],
      ['TEMPO 1500 TSRA', 'Tạm thời tầm nhìn giảm 1,500 m kèm dông mưa (TSRA)']
    ]
  },
  {
    name: 'VVDN — Đà Nẵng',
    raw: 'METAR VVDN 180200Z 35015KT CAVOK 28/21 Q1014 NOSIG',
    items: [
      ['35015KT', 'Gió hướng 350° (Bắc), tốc độ 15 knots'],
      ['CAVOK', 'Tầm nhìn >= 10 km, không mây dưới 5,000 ft, không thời tiết nguy hiểm'],
      ['28/21', 'Nhiệt độ 28°C / Điểm sương 21°C'],
      ['Q1014', 'Khí áp QNH 1014 hPa']
    ]
  }
];

const STORAGE_MASTERED = 'vaa_atc_mastered_v2';
const STORAGE_QUIZ = 'vaa_atc_unit_quiz_v1';
const STORAGE_THEME = 'vaa_atc_theme_v1';
const STORAGE_VOICE = 'vaa_atc_voice_v1';
const STORAGE_RATE = 'vaa_atc_rate_v1';

const UNITS = Array.isArray(window.AVIATION_UNITS) ? window.AVIATION_UNITS : [];
const ATC_SCENARIOS = Array.isArray(window.ATC_SENTENCE_SCENARIOS) ? window.ATC_SENTENCE_SCENARIOS : [];

const state = {
  view: 'overview',
  category: 'all',
  activeUnitId: 1,
  unitMode: 'flashcards',
  fcIndex: 0,
  fcFlipped: false,
  hideRole: null,
  quizAnswers: {},
  drillFilter: 'mix',
  currentDrill: null,
  metarIndex: 0,
  atcPosFilter: 'ALL',
  activeAtcId: ATC_SCENARIOS[0]?.id || 'twr-2',
  atcMode: 'shadow',
  atcBuildOrder: [],
  atcShuffledChunks: [],
  mastered: new Set(JSON.parse(localStorage.getItem(STORAGE_MASTERED) || '[]')),
  unitQuizScores: JSON.parse(localStorage.getItem(STORAGE_QUIZ) || '{}'),
  selectedVoiceName: localStorage.getItem(STORAGE_VOICE) || '',
  speechRate: Number(localStorage.getItem(STORAGE_RATE) || '0.95')
};

function getPreferredVoices() {
  if (!('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  const en = all.filter((v) => /^en[-_]/i.test(v.lang));
  return en.sort((a, b) => {
    const score = (v) => {
      let s = 0;
      if (/natural|neural|online/i.test(v.name)) s += 50;
      if (/google/i.test(v.name)) s += 30;
      if (/en-GB/i.test(v.lang)) s += 15;
      if (/en-US/i.test(v.lang)) s += 10;
      return s;
    };
    return score(b) - score(a);
  });
}

function populateVoiceControls() {
  const select = document.getElementById('voice-select');
  const rateSelect = document.getElementById('rate-select');
  if (rateSelect) {
    rateSelect.value = String(state.speechRate);
  }
  if (!select) return;
  const voices = getPreferredVoices();
  if (!voices.length) {
    select.innerHTML = '<option value="">Giọng mặc định (EN)</option>';
    return;
  }
  if (!state.selectedVoiceName || !voices.some((v) => v.name === state.selectedVoiceName)) {
    state.selectedVoiceName = voices[0].name;
  }
  select.innerHTML = voices
    .map((v) => `<option value="${escapeHtml(v.name)}">${escapeHtml(v.name.replace('Microsoft ', '').replace(' Online (Natural)', ' ★'))} (${v.lang})</option>`)
    .join('');
  select.value = state.selectedVoiceName;
}

function digitsToIcaoTts(str) {
  return String(str).toUpperCase().split('').map((ch) => ICAO_TTS_NUMBERS[ch] || NATO_TTS_MAP[ch] || ch).join(' ');
}

function formatRtForSpeech(text) {
  let out = String(text);
  // Flight levels: FL 380 / FL380 -> Flight Level tree eight zero
  out = out.replace(/\bFL\s*(\d{2,3})\b/gi, (_, d) => `Flight Level ${digitsToIcaoTts(d)}`);
  // Mach numbers: Mach .85 -> Mach decimal eight fife
  out = out.replace(/\bMach\s*\.(\d+)\b/gi, (_, d) => `Mach decimal ${digitsToIcaoTts(d)}`);
  // Frequencies & decimals: 123.6, 118.100 -> one two tree decimal six
  out = out.replace(/\b(\d{3})\.(\d{1,3})\b/g, (_, w, dec) => `${digitsToIcaoTts(w)} decimal ${digitsToIcaoTts(dec)}`);
  // Runways: runway 25R / 27L / 09 -> runway two fife right
  out = out.replace(/\b(runway|RWY)\s+(\d{2})([LRC])?\b/gi, (_, rw, num, side) => {
    const sideWord = side ? ({ L: ' left', R: ' right', C: ' center' }[side.toUpperCase()] || '') : '';
    return `runway ${digitsToIcaoTts(num)}${sideWord}`;
  });
  // QNH / QFE: QFE 1006 -> Q F E one zero zero six
  out = out.replace(/\b(QNH|QFE)\s+(\d{3,4})\b/gi, (_, q, num) => `${q.split('').join(' ')} ${digitsToIcaoTts(num)}`);
  // Squawk / Heading / Wind directions: Squawk 7700, heading 050, wind 270
  out = out.replace(/\b(Squawk|squawking|heading|wind)\s+(\d{3,4})\b/gi, (_, kw, num) => `${kw} ${digitsToIcaoTts(num)}`);
  // Exact thousands/hundreds for altitude/visibility/distance (e.g., 2,000 -> two thousand)
  out = out.replace(/\b(\d{1,2}),000\b/g, (_, n) => `${digitsToIcaoTts(n)} thousand`);
  out = out.replace(/\b(\d)00\b/g, (_, n) => `${digitsToIcaoTts(n)} hundred`);
  // Alphanumeric callsigns like MC798, S27H, N45AC, M246, TJB, A30, S62, ES23
  out = out.replace(/\b(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])[A-Z]{1,3}\d{1,4}[A-Z]{0,2}\b/g, (cs) => {
    if (/^(A319|A320|A380|B737|B747|B757|B767|B777)$/i.test(cs)) {
      return cs[0] + ' ' + digitsToIcaoTts(cs.slice(1));
    }
    return digitsToIcaoTts(cs);
  });
  // Airline + flight digits (e.g., Vietnam 214, Macair 319, Kite 63)
  out = out.replace(/\b(Vietnam|VietJet|Bamboo|Pacific|Macair|Quickair|Executive|Kite|Polar|Interflight|Divestream|Siberian|Fastair)\s+(\d{2,4}[A-Z]?)\b/gi, (_, airline, num) => `${airline} ${digitsToIcaoTts(num)}`);
  // Remaining standalone 2-4 digit ATC numbers (e.g., at 19 kt, at 26 kt, 180 turn)
  out = out.replace(/\b(\d{2,3})\b/g, (num) => digitsToIcaoTts(num));
  return out;
}

function saveMastered() {
  localStorage.setItem(STORAGE_MASTERED, JSON.stringify([...state.mastered]));
}

function updateClocks() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const zEl = document.getElementById('zulu-clock');
  const lEl = document.getElementById('local-clock');
  if (zEl) zEl.textContent = `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}Z`;
  if (lEl) lEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_THEME, theme);
  const sun = document.getElementById('theme-icon-sun');
  const moon = document.getElementById('theme-icon-moon');
  if (sun && moon) {
    sun.classList.toggle('hidden', theme === 'dark');
    moon.classList.toggle('hidden', theme === 'light');
  }
}

function createUtterance(text, rateOverride = null, pitch = 1.0, useIcaoRt = false) {
  const utter = new SpeechSynthesisUtterance(useIcaoRt ? formatRtForSpeech(text) : text);
  const voices = getPreferredVoices();
  const chosen = voices.find((v) => v.name === state.selectedVoiceName) || voices[0];
  if (chosen) {
    utter.voice = chosen;
    utter.lang = chosen.lang;
  } else {
    utter.lang = 'en-US';
  }
  utter.rate = rateOverride || state.speechRate || 0.95;
  utter.pitch = pitch;
  return utter;
}

function speakText(text, rateOverride = null, pitch = 1.0, useIcaoRt = false) {
  if (!('speechSynthesis' in window)) {
    alert('Trình duyệt của bạn chưa hỗ trợ đọc giọng nói (Web Speech API).');
    return;
  }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(createUtterance(text, rateOverride, pitch, useIcaoRt));
}

function switchView(viewName) {
  state.view = viewName;
  document.querySelectorAll('.view-container').forEach((el) => {
    el.classList.toggle('hidden', el.id !== `view-${viewName}`);
  });
  document.querySelectorAll('.nav-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.view === viewName);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateStats() {
  const unitVocabCount = UNITS.reduce((sum, u) => sum + u.vocab.length, 0);
  const basicsDone = ICAO_TERMS.filter((t) => state.mastered.has(`icao:${t.code}`)).length;
  const unitsVocabDone = UNITS.reduce((sum, u) => sum + u.vocab.filter((v) => state.mastered.has(`u${u.id}:${v.term}`)).length, 0);
  const quizzedCount = Object.keys(state.unitQuizScores).length;

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt('stat-basics-progress', `${basicsDone} / ${ICAO_TERMS.length}`);
  setTxt('stat-units-vocab', `${unitsVocabDone} / ${unitVocabCount}`);
  setTxt('stat-units-quizzed', `${quizzedCount} / 12`);
  setTxt('step2-progress-tag', `${basicsDone} / ${ICAO_TERMS.length} thẻ`);
  setTxt('unit-overall-progress', `${quizzedCount} / 12 Units hoàn thành Quiz`);

  // Suggest next un-quizzed Unit on Step 3 card
  const nextUnit = UNITS.find((u) => !state.unitQuizScores[u.id]) || UNITS[0];
  if (nextUnit) {
    setTxt('step3-progress-tag', `Gợi ý: ${nextUnit.code}`);
    const btn = document.getElementById('btn-continue-unit');
    if (btn) {
      btn.textContent = `Vào học ${nextUnit.code}: ${nextUnit.title} →`;
      btn.dataset.nextUnitId = String(nextUnit.id);
    }
  }
}

function renderTermCards(items, targetEl, showUnitBadge = false) {
  if (!targetEl) return;
  if (!items.length) {
    targetEl.innerHTML = '<p class="panel-subtitle">Không tìm thấy thuật ngữ phù hợp.</p>';
    return;
  }
  targetEl.innerHTML = items.map((item) => {
    const key = item.key || item.code || item.term;
    const isDone = state.mastered.has(key);
    const title = item.code || item.term;
    const subtitle = item.full || item.en;
    const jumpAttr = item.unitId ? `data-jump-unit="${item.unitId}"` : '';
    return `
      <article class="term-card ${isDone ? 'mastered' : ''}" data-key="${escapeHtml(key)}" ${jumpAttr} tabindex="0" role="button">
        <div class="term-head">
          <span class="term-code">${escapeHtml(title)} ${showUnitBadge && item.unitCode ? `<span class="tag-mono">${escapeHtml(item.unitCode)}</span>` : ''}</span>
          <span class="term-check">${isDone ? '✓ Đã thuộc' : 'Đánh dấu'}</span>
        </div>
        <div class="term-full">${escapeHtml(subtitle)}</div>
        <div class="term-vi">${escapeHtml(item.vi)}</div>
      </article>
    `;
  }).join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function refreshGlossaryView() {
  const grid = document.getElementById('glossary-grid');
  const filtered = state.category === 'all'
    ? ICAO_TERMS
    : ICAO_TERMS.filter((t) => t.cat === state.category);
  renderTermCards(filtered.map((t) => ({ ...t, key: `icao:${t.code}` })), grid);
}

function toggleMastered(key) {
  if (!key) return;
  if (state.mastered.has(key)) {
    state.mastered.delete(key);
  } else {
    state.mastered.add(key);
  }
  saveMastered();
  updateStats();
  refreshGlossaryView();
  if (state.view === 'units') renderActiveUnit();
  const q = document.getElementById('quick-search')?.value.trim();
  if (q) handleSearch(q);
}

function handleSearch(query) {
  const q = query.trim().toLowerCase();
  const section = document.getElementById('search-results-section');
  const grid = document.getElementById('search-results-grid');
  const count = document.getElementById('search-count');

  if (!q) {
    section?.classList.add('hidden');
    return;
  }

  const unitPool = UNITS.flatMap((u) =>
    u.vocab.map((v) => ({
      key: `u${u.id}:${v.term}`,
      code: v.term,
      full: v.en,
      vi: v.vi,
      unitId: u.id,
      unitCode: u.code
    }))
  );
  const icaoPool = ICAO_TERMS.map((t) => ({ ...t, key: `icao:${t.code}` }));
  const airportPool = VN_AIRPORTS.map((a) => ({ ...a, key: `apt:${a.code}` }));

  const matches = [...unitPool, ...icaoPool, ...airportPool].filter((item) =>
    item.code.toLowerCase().includes(q) ||
    item.full.toLowerCase().includes(q) ||
    item.vi.toLowerCase().includes(q)
  );

  section?.classList.remove('hidden');
  if (count) count.textContent = `Tìm thấy ${matches.length} kết quả cho "${query.trim()}"`;
  renderTermCards(matches.slice(0, 20), grid, true);
}

const ICAO_LETTERS_GUIDE = [
  ['A', 'Alfa', 'AL-fah', 'Alpha'], ['B', 'Bravo', 'BRAH-voh', 'Bravo'],
  ['C', 'Charlie', 'CHAR-lee', 'Charlie'], ['D', 'Delta', 'DELL-tah', 'Delta'],
  ['E', 'Echo', 'ECK-oh', 'Echo'], ['F', 'Foxtrot', 'FOKS-trot', 'Foxtrot'],
  ['G', 'Golf', 'GOLF', 'Golf'], ['H', 'Hotel', 'hoh-TELL', 'Hotel'],
  ['I', 'India', 'IN-dee-ah', 'India'], ['J', 'Juliett', 'JEW-lee-ETT', 'Juliet'],
  ['K', 'Kilo', 'KEY-loh', 'Kilo'], ['L', 'Lima', 'LEE-mah', 'Lima'],
  ['M', 'Mike', 'MIKE', 'Mike'], ['N', 'November', 'no-VEM-ber', 'November'],
  ['O', 'Oscar', 'OSS-cah', 'Oscar'], ['P', 'Papa', 'pah-PAH', 'Papa'],
  ['Q', 'Quebec', 'keh-BECK', 'Quebec'], ['R', 'Romeo', 'ROW-me-oh', 'Romeo'],
  ['S', 'Sierra', 'see-AIR-rah', 'Sierra'], ['T', 'Tango', 'TANG-go', 'Tango'],
  ['U', 'Uniform', 'YOU-nee-form', 'Uniform'], ['V', 'Victor', 'VIK-tah', 'Victor'],
  ['W', 'Whiskey', 'WISS-key', 'Whiskey'], ['X', 'X-ray', 'ECKS-ray', 'X-ray'],
  ['Y', 'Yankee', 'YANG-key', 'Yankee'], ['Z', 'Zulu', 'ZOO-loo', 'Zulu']
];

const ICAO_NUMBERS_GUIDE = [
  ['0', 'Zero', 'ZEE-ro', 'zero'], ['1', 'One', 'WUN', 'one'],
  ['2', 'Two', 'TOO', 'two'], ['3', 'Three', 'TREE', 'tree'],
  ['4', 'Four', 'FOW-er', 'four'], ['5', 'Five', 'FIFE', 'fife'],
  ['6', 'Six', 'SIX', 'six'], ['7', 'Seven', 'SEV-en', 'seven'],
  ['8', 'Eight', 'AIT', 'eight'], ['9', 'Nine', 'NIN-er', 'niner'],
  ['.', 'Decimal', 'DAY-SEE-MAL', 'decimal'],
  ['100', 'Hundred', 'HUN-dred', 'hundred'],
  ['1000', 'Thousand', 'TOU-SAND', 'thousand']
];

function renderNatoMini() {
  const container = document.getElementById('nato-mini');
  if (container) {
    container.innerHTML = Object.entries(NATO_MAP)
      .map(([letter, word]) => `<span class="nato-chip"><strong>${letter}</strong> ${word}</span>`)
      .join('');
  }

  const lettersEl = document.getElementById('home-icao-letters');
  if (lettersEl) {
    lettersEl.innerHTML = ICAO_LETTERS_GUIDE.map(([key, word, phon, tts]) => `
      <button type="button" class="icao-tile" data-icao-tts="${tts}" title="Bấm để nghe ${word}">
        <div class="icao-tile-top">
          <span class="icao-key">${key}</span>
          <span class="icao-word">${word}</span>
        </div>
        <span class="icao-phon">${phon}</span>
      </button>
    `).join('');
  }

  const numsEl = document.getElementById('home-icao-numbers');
  if (numsEl) {
    numsEl.innerHTML = ICAO_NUMBERS_GUIDE.map(([key, word, phon, tts]) => `
      <button type="button" class="icao-tile" data-icao-tts="${tts}" title="Bấm để nghe ${phon}">
        <div class="icao-tile-top">
          <span class="icao-key">${key}</span>
          <span class="icao-word">${word}</span>
        </div>
        <span class="icao-phon">${phon}</span>
      </button>
    `).join('');
  }
}

/* ==================== 12 UNITS CURRICULUM ==================== */
function getActiveUnit() {
  return UNITS.find((u) => u.id === state.activeUnitId) || UNITS[0];
}

function renderUnitSelector() {
  const grid = document.getElementById('unit-selector-grid');
  if (!grid) return;
  grid.innerHTML = UNITS.map((u) => {
    const doneVocab = u.vocab.filter((v) => state.mastered.has(`u${u.id}:${v.term}`)).length;
    const quizScore = state.unitQuizScores[u.id];
    const badge = quizScore ? `Quiz ${quizScore.correct}/${quizScore.total}` : `${doneVocab}/${u.vocab.length} thẻ`;
    return `
      <button type="button" class="unit-tile ${u.id === state.activeUnitId ? 'active' : ''}" data-unit-id="${u.id}">
        <div class="unit-tile-top">
          <span>${u.code}</span>
          <span>${badge}</span>
        </div>
        <div class="unit-tile-title">${escapeHtml(u.title)}</div>
        <div class="unit-tile-vi">${escapeHtml(u.titleVi)}</div>
      </button>
    `;
  }).join('');
}

function renderActiveUnit() {
  const unit = getActiveUnit();
  if (!unit) return;

  renderUnitSelector();

  const doneCount = unit.vocab.filter((v) => state.mastered.has(`u${unit.id}:${v.term}`)).length;
  document.getElementById('active-unit-code').textContent = unit.code;
  document.getElementById('active-unit-stats').textContent = `${doneCount}/${unit.vocab.length} từ đã thuộc`;
  document.getElementById('active-unit-title').textContent = `${unit.title} — ${unit.titleVi}`;
  document.getElementById('active-unit-focus').textContent = unit.focus;

  // Toggle mode panels
  document.querySelectorAll('.mode-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.mode === state.unitMode);
  });
  ['flashcards', 'phrases', 'dialogue', 'quiz'].forEach((m) => {
    document.getElementById(`unit-mode-${m}`)?.classList.toggle('hidden', state.unitMode !== m);
  });

  // 1. Flashcards & Vocab List
  if (state.fcIndex >= unit.vocab.length) state.fcIndex = 0;
  const card = unit.vocab[state.fcIndex];
  const cardKey = `u${unit.id}:${card.term}`;
  const isDone = state.mastered.has(cardKey);

  document.getElementById('fc-counter').textContent = `${state.fcIndex + 1} / ${unit.vocab.length}`;
  const statusBadge = document.getElementById('fc-status-badge');
  statusBadge.textContent = isDone ? '✓ Đã thuộc' : 'Chưa thuộc';
  statusBadge.style.background = isDone ? 'var(--emerald-soft)' : '';
  statusBadge.style.color = isDone ? 'var(--emerald)' : '';

  document.getElementById('fc-term').textContent = card.term;
  document.getElementById('fc-vi').textContent = card.vi;
  document.getElementById('fc-en').textContent = card.en;
  document.getElementById('fc-ex').textContent = `“${card.ex}”`;
  document.getElementById('fc-front').classList.toggle('hidden', state.fcFlipped);
  document.getElementById('fc-back').classList.toggle('hidden', !state.fcFlipped);

  const vocabGrid = document.getElementById('unit-vocab-grid');
  renderTermCards(unit.vocab.map((v) => ({
    key: `u${unit.id}:${v.term}`,
    code: v.term,
    full: v.en,
    vi: v.vi
  })), vocabGrid);

  // 2. Functional Phrases
  const phrasesList = document.getElementById('unit-phrases-list');
  phrasesList.innerHTML = unit.phrases.map((p, idx) => `
    <div class="phrase-row">
      <div>
        <div class="phrase-en">${escapeHtml(p.phrase)}</div>
        <div class="phrase-vi">${escapeHtml(p.vi)}</div>
        <div class="phrase-usage">${escapeHtml(p.usage)}</div>
      </div>
      <button class="btn btn-sm btn-secondary btn-speak-phrase" data-phrase-idx="${idx}" type="button">🔊 Nghe</button>
    </div>
  `).join('');

  // 3. Dialogue
  document.getElementById('dialogue-title').textContent = unit.scenario.title;
  document.getElementById('dialogue-meta').textContent = `Callsign: ${unit.scenario.callsign} • Vị trí: ${unit.scenario.position}`;
  const dialogueBox = document.getElementById('unit-dialogue-lines');
  dialogueBox.innerHTML = unit.scenario.lines.map((line) => {
    const isPilot = line.role === 'PILOT';
    const isMasked = (state.hideRole === 'ATC' && !isPilot) || (state.hideRole === 'PILOT' && isPilot);
    return `
      <div class="rt-line ${isPilot ? 'pilot' : 'atc'} ${isMasked ? 'masked' : ''}" title="${isMasked ? 'Di chuột để xem gợi ý' : ''}">
        <span class="rt-role">${line.role}</span>
        <p>${escapeHtml(line.text)}</p>
      </div>
    `;
  }).join('');

  // 4. Quiz
  renderUnitQuiz(unit);
}

function renderUnitQuiz(unit) {
  const container = document.getElementById('unit-quiz-container');
  const resultEl = document.getElementById('unit-quiz-result');
  const unitAns = state.quizAnswers[unit.id] || {};

  container.innerHTML = unit.quiz.map((qItem, qIdx) => {
    const chosen = unitAns[qIdx];
    const answered = chosen !== undefined;
    return `
      <div class="quiz-item">
        <div class="quiz-q">Câu ${qIdx + 1}: ${escapeHtml(qItem.q)}</div>
        <div class="quiz-opts">
          ${qItem.opts.map((opt, oIdx) => {
            let cls = 'quiz-opt';
            if (answered) {
              if (oIdx === qItem.ans) cls += ' correct';
              else if (oIdx === chosen) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" data-qidx="${qIdx}" data-oidx="${oIdx}" ${answered ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
          }).join('')}
        </div>
        ${answered ? `<div class="quiz-exp">💡 ${escapeHtml(qItem.exp)}</div>` : ''}
      </div>
    `;
  }).join('');

  const total = unit.quiz.length;
  const answeredCount = Object.keys(unitAns).length;
  if (answeredCount === total) {
    const correct = unit.quiz.reduce((sum, qItem, i) => sum + (unitAns[i] === qItem.ans ? 1 : 0), 0);
    state.unitQuizScores[unit.id] = { correct, total };
    localStorage.setItem(STORAGE_QUIZ, JSON.stringify(state.unitQuizScores));
    updateStats();
    renderUnitSelector();
    resultEl.textContent = `Hoàn thành: ${correct}/${total} câu đúng!`;
  } else {
    resultEl.textContent = `Đã trả lời ${answeredCount}/${total} câu`;
  }
}

/* ==================== DRILLS: NATO, NUMBERS & METAR ==================== */
function toIcaoSpeech(text) {
  return text.toUpperCase().split('').map((ch) => {
    if (NATO_MAP[ch]) return NATO_MAP[ch];
    if (ICAO_NUMBERS[ch]) return ICAO_NUMBERS[ch];
    return ch;
  }).join(' ');
}

function toIcaoTtsSpeech(text) {
  return text.toUpperCase().split('').map((ch) => {
    if (NATO_TTS_MAP[ch]) return NATO_TTS_MAP[ch];
    if (ICAO_TTS_NUMBERS[ch]) return ICAO_TTS_NUMBERS[ch];
    return ch;
  }).join(', ');
}

function generateDrill() {
  const types = state.drillFilter === 'mix' ? ['callsign', 'squawk', 'fl', 'freq'] : [state.drillFilter];
  const chosen = types[Math.floor(Math.random() * types.length)];
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  let label = '';
  let prompt = '';
  let solution = '';
  let ttsText = '';

  if (chosen === 'callsign') {
    const airlines = [
      ['HVN', 'Vietnam', 'Vietnam Airlines'],
      ['VJC', 'VietJet', 'VietJet Air'],
      ['BAV', 'Bamboo', 'Bamboo Airways'],
      ['PIC', 'Pacific', 'Pacific Airlines'],
      ['SIA', 'Singapore', 'Singapore Airlines'],
      ['CPA', 'Cathay', 'Cathay Pacific'],
      ['THA', 'Thai', 'Thai Airways'],
      ['MAS', 'Malaysian', 'Malaysia Airlines'],
      ['KAL', 'Korean Air', 'Korean Air'],
      ['AAR', 'Asiana', 'Asiana Airlines'],
      ['JAL', 'Japan Air', 'Japan Airlines'],
      ['ANA', 'All Nippon', 'All Nippon Airways'],
      ['EVA', 'Eva', 'EVA Air'],
      ['CAL', 'Dynasty', 'China Airlines'],
      ['CCA', 'Air China', 'Air China'],
      ['CSN', 'China Southern', 'China Southern'],
      ['UAE', 'Emirates', 'Emirates'],
      ['QTR', 'Qatari', 'Qatar Airways'],
      ['AFR', 'Air France', 'Air France'],
      ['BAW', 'Speedbird', 'British Airways'],
      ['DLH', 'Lufthansa', 'Lufthansa'],
      ['KLM', 'KLM', 'KLM Royal Dutch'],
      ['QFA', 'Qantas', 'Qantas'],
      ['UAL', 'United', 'United Airlines'],
      ['FDX', 'FedEx', 'FedEx Express']
    ];
    const [code, telephony, fullName] = airlines[rand(0, airlines.length - 1)];
    const lenRoll = rand(1, 10);
    let flightId = `${rand(1, 9)}${rand(0, 9)}${rand(0, 9)}`;
    if (lenRoll <= 2) {
      flightId = `${rand(1, 9)}${rand(0, 9)}`;
    } else if (lenRoll >= 8) {
      const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
      flightId = `${rand(1, 9)}${rand(0, 9)}${letters[rand(0, letters.length - 1)]}`;
    }
    label = `CALLSIGN HÀNG KHÔNG (${fullName.toUpperCase()})`;
    prompt = `${code}${flightId}`;
    solution = `Chữ-số NATO: ${toIcaoSpeech(prompt)} | Tên gọi hãng (${fullName}): ${telephony} ${toIcaoSpeech(flightId)}`;
    ttsText = `${telephony}, ${toIcaoTtsSpeech(flightId)}`;

    const tailTokens = flightId.split('').map((ch) => (NATO_MAP[ch] ? NATO_MAP[ch] : ch));
    const telephonyTokens = telephony.toLowerCase().split(/\s+/);
    const fullNameTokens = fullName.toLowerCase().split(/\s+/);
    state.currentDrill = {
      label, prompt, solution, ttsText,
      acceptedForms: [
        [...code.split('').map((c) => NATO_MAP[c]), ...tailTokens],
        [...telephonyTokens, ...tailTokens],
        [...fullNameTokens, ...tailTokens]
      ]
    };
  } else if (chosen === 'squawk') {
    const d = () => rand(0, 7);
    const sq = `${d()}${d()}${d()}${d()}`;
    label = 'MÃ PHÁT ĐÁP SSR (SQUAWK 0–7)';
    prompt = sq;
    solution = `Squawk ${toIcaoSpeech(sq)}`;
    ttsText = `Squawk, ${toIcaoTtsSpeech(sq)}`;
    state.currentDrill = {
      label, prompt, solution, ttsText,
      acceptedForms: [
        ['squawk', ...sq.split('')],
        [...sq.split('')]
      ]
    };
  } else if (chosen === 'fl') {
    const fl = rand(10, 41) * 10;
    label = 'MỰC BAY (FLIGHT LEVEL)';
    prompt = `FL${fl}`;
    solution = `Flight Level ${toIcaoSpeech(String(fl))}`;
    ttsText = `Flight Level, ${toIcaoTtsSpeech(String(fl))}`;
    state.currentDrill = {
      label, prompt, solution, ttsText,
      acceptedForms: [
        ['flight', 'level', ...String(fl).split('')],
        ['foxtrot', 'lima', ...String(fl).split('')],
        [...String(fl).split('')]
      ]
    };
  } else {
    const whole = ['118', '119', '120', '121', '124', '125', '132'][rand(0, 6)];
    const dec = ['100', '250', '350', '500', '750', '800', '900'][rand(0, 6)];
    label = 'TẦN SỐ VÔ TUYẾN VHF (MHz)';
    prompt = `${whole}.${dec}`;
    solution = toIcaoSpeech(prompt);
    ttsText = toIcaoTtsSpeech(prompt);
    state.currentDrill = {
      label, prompt, solution, ttsText,
      acceptedForms: [
        [...whole.split(''), 'decimal', ...dec.split('')]
      ]
    };
  }

  document.getElementById('drill-label').textContent = label;
  document.getElementById('drill-prompt').textContent = prompt;
  document.getElementById('drill-answer-input').value = '';
  const solEl = document.getElementById('drill-solution');
  solEl.innerHTML = '';
  solEl.className = 'drill-solution hidden';
}

/* ==================== FUZZY ICAO GRADER ==================== */
const CANONICAL_NUM_ALIASES = {
  '0': ['0', 'zero', 'oh'],
  '1': ['1', 'one', 'wun'],
  '2': ['2', 'two', 'too'],
  '3': ['3', 'three', 'tree'],
  '4': ['4', 'four', 'fower', 'for'],
  '5': ['5', 'five', 'fife'],
  '6': ['6', 'six'],
  '7': ['7', 'seven'],
  '8': ['8', 'eight', 'ait'],
  '9': ['9', 'nine', 'niner'],
  decimal: ['decimal', 'dayseemal', 'point', 'dot']
};

const NATO_SPELLING_ALIASES = {
  alfa: ['alfa', 'alpha'],
  juliett: ['juliett', 'juliet'],
  xray: ['xray', 'x-ray'],
  whiskey: ['whiskey', 'whisky'],
  oscar: ['oscar', 'oskar']
};

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function tokenizeUserDrillInput(raw) {
  let cleaned = String(raw || '').toLowerCase().trim();
  cleaned = cleaned.replace(/day[-\s]*see[-\s]*mal/g, ' decimal ');
  cleaned = cleaned.replace(/x[-\s]*ray/g, ' xray ');
  cleaned = cleaned.replace(/viet[-\s]*jet/g, ' vietjet ');
  cleaned = cleaned.replace(/speed[-\s]*bird/g, ' speedbird ');
  cleaned = cleaned.replace(/fed[-\s]*ex/g, ' fedex ');
  cleaned = cleaned.replace(/fow[-\s]*er/g, ' fower ');
  cleaned = cleaned.replace(/sev[-\s]*en/g, ' seven ');
  cleaned = cleaned.replace(/nin[-\s]*er/g, ' niner ');
  // Split glued alphanumeric tokens like hvn214 or 118.100 into tokens
  cleaned = cleaned.replace(/\./g, ' decimal ');
  cleaned = cleaned.replace(/(\d)/g, ' $1 ');
  return cleaned.split(/[^a-z0-9]+/).filter(Boolean);
}

function matchSingleToken(userTok, expectedKey) {
  const exp = String(expectedKey).toLowerCase();
  const u = String(userTok).toLowerCase();

  // 1. Numeric / decimal slot
  if (CANONICAL_NUM_ALIASES[exp]) {
    const aliases = CANONICAL_NUM_ALIASES[exp];
    if (aliases.includes(u)) {
      const isStrictIcao = u === exp || u === (ICAO_NUMBERS[exp] || '').replace(/-/g, '').toLowerCase() || (exp === 'decimal' && u === 'decimal');
      return { ok: true, minorNote: isStrictIcao ? null : `"${userTok}" → chuẩn ICAO: ${ICAO_NUMBERS[exp] || 'Decimal'}` };
    }
    if (u.length >= 4) {
      for (const al of aliases) {
        if (al.length >= 4 && levenshtein(u, al) <= 1) {
          return { ok: true, minorNote: `"${userTok}" (châm chước) → chuẩn: ${ICAO_NUMBERS[exp] || 'Decimal'}` };
        }
      }
    }
    return { ok: false };
  }

  // 2. NATO / word slot
  if (u === exp) return { ok: true, minorNote: null };
  const cleanExp = exp.replace(/-/g, '');
  if (u === cleanExp) return { ok: true, minorNote: null };

  const aliases = NATO_SPELLING_ALIASES[cleanExp];
  if (aliases && aliases.includes(u)) {
    return { ok: true, minorNote: `"${userTok}" (châm chước) → chuẩn ICAO: ${expectedKey}` };
  }

  const maxDist = cleanExp.length >= 7 ? 2 : cleanExp.length >= 4 ? 1 : 0;
  if (maxDist > 0 && Math.abs(u.length - cleanExp.length) <= maxDist && levenshtein(u, cleanExp) <= maxDist) {
    return { ok: true, minorNote: `"${userTok}" (gần đúng) → chuẩn: ${expectedKey}` };
  }
  return { ok: false };
}

function gradeDrillAnswer(rawInput, acceptedForms) {
  const userTokens = tokenizeUserDrillInput(rawInput);
  if (!userTokens.length) return { empty: true };

  let best = null;
  for (const form of acceptedForms) {
    let correctCount = 0;
    const details = [];
    const notes = [];
    const len = Math.max(form.length, userTokens.length);

    for (let i = 0; i < form.length; i++) {
      const expKey = form[i];
      const uTok = userTokens[i];
      const displayExp = ICAO_NUMBERS[expKey] || (expKey === 'decimal' ? 'Decimal' : expKey);
      if (!uTok) {
        details.push({ ok: false, text: `Thiếu "${displayExp}"` });
        continue;
      }
      const res = matchSingleToken(uTok, expKey);
      if (res.ok) {
        correctCount++;
        details.push({ ok: true, text: uTok });
        if (res.minorNote) notes.push(res.minorNote);
      } else {
        details.push({ ok: false, text: `"${uTok}" ≠ ${displayExp}` });
      }
    }

    const extraCount = Math.max(0, userTokens.length - form.length);
    const score = correctCount / len;
    if (!best || score > best.score || (score === best.score && form.length > best.expectedLen)) {
      best = {
        score,
        correctCount,
        expectedLen: form.length,
        extraCount,
        exactAll: correctCount === form.length && extraCount === 0,
        details,
        notes
      };
    }
  }
  return best;
}

function renderMetarDrill() {
  const sample = METAR_SAMPLES[state.metarIndex % METAR_SAMPLES.length];
  document.getElementById('metar-airport-name').textContent = sample.name;
  document.getElementById('metar-raw-code').textContent = sample.raw;
  document.getElementById('metar-qa').textContent = 'Hãy tự dịch bản tin trên (gió, tầm nhìn, mây, nhiệt độ/điểm sương, QNH) rồi bấm nút bên dưới để đối chiếu.';
  const box = document.getElementById('metar-breakdown-box');
  box.innerHTML = sample.items.map(([k, v]) => `<div><span>${escapeHtml(k)}</span>${escapeHtml(v)}</div>`).join('');
  box.classList.add('hidden');
}

/* ==================== ATC FULL-SENTENCE FLUENCY ==================== */
function getActiveAtcScenario() {
  return ATC_SCENARIOS.find((s) => s.id === state.activeAtcId) || ATC_SCENARIOS[0];
}

function resetAtcBuild(scenario) {
  state.atcBuildOrder = [];
  const indexed = scenario.chunks.map((c, idx) => ({ ...c, origIdx: idx }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  state.atcShuffledChunks = indexed;
}

function renderAtcView() {
  if (!ATC_SCENARIOS.length) return;
  const listEl = document.getElementById('atc-scenario-list');
  const filtered = state.atcPosFilter === 'ALL'
    ? ATC_SCENARIOS
    : ATC_SCENARIOS.filter((s) => s.pos === state.atcPosFilter);

  if (!filtered.some((s) => s.id === state.activeAtcId) && filtered.length) {
    state.activeAtcId = filtered[0].id;
    resetAtcBuild(filtered[0]);
  }

  const sc = getActiveAtcScenario();
  if (!state.atcShuffledChunks.length) resetAtcBuild(sc);

  listEl.innerHTML = filtered.map((item) => `
    <button type="button" class="atc-sc-btn ${item.id === sc.id ? 'active' : ''}" data-atc-id="${item.id}">
      <span class="atc-sc-meta">${escapeHtml(item.posName)}</span>
      <span class="atc-sc-title">${escapeHtml(item.title)}</span>
    </button>
  `).join('');

  document.getElementById('atc-active-pos').textContent = sc.posName.toUpperCase();
  document.getElementById('atc-active-id').textContent = sc.id.toUpperCase();
  document.getElementById('atc-active-title').textContent = sc.title;

  document.querySelectorAll('.atc-mode-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.atcMode === state.atcMode);
  });
  ['shadow', 'build', 'blind'].forEach((m) => {
    document.getElementById(`atc-mode-${m}`)?.classList.toggle('hidden', state.atcMode !== m);
  });

  // Mode 1: Shadowing chunks
  document.getElementById('atc-chunks-row').innerHTML = sc.chunks.map((c, idx) => `
    <button type="button" class="chunk-pill role-${c.role}" data-chunk-idx="${idx}" title="Bấm để nghe riêng cụm này">
      <span class="chunk-role">${idx + 1}. ${c.role}</span>
      <span class="chunk-en">${escapeHtml(c.text)}</span>
      <span class="chunk-vi">${escapeHtml(c.vi)}</span>
    </button>
  `).join('');
  document.getElementById('atc-full-text').textContent = sc.chunks.map((c) => c.text).join('  /  ');

  // Mode 2: Build
  document.getElementById('atc-build-brief').textContent = sc.rawBrief;
  const ansBox = document.getElementById('atc-build-answer');
  const poolBox = document.getElementById('atc-build-pool');
  const feedbackEl = document.getElementById('atc-build-feedback');
  const speakBuiltBtn = document.getElementById('btn-atc-build-speak');

  ansBox.innerHTML = state.atcBuildOrder.length
    ? state.atcBuildOrder.map((origIdx) => `<span class="build-chip">${escapeHtml(sc.chunks[origIdx].text)}</span>`).join('')
    : '<span class="panel-subtitle">Bấm các khối bên dưới theo đúng thứ tự câu ATC...</span>';

  poolBox.innerHTML = state.atcShuffledChunks.map((c, sIdx) => {
    const used = state.atcBuildOrder.includes(c.origIdx);
    return `<button type="button" class="build-chip" data-pool-sidx="${sIdx}" ${used ? 'disabled' : ''}>${escapeHtml(c.text)}</button>`;
  }).join('');

  if (state.atcBuildOrder.length === sc.chunks.length) {
    const isCorrect = state.atcBuildOrder.every((val, i) => val === i);
    if (isCorrect) {
      feedbackEl.textContent = '✓ Chính xác 100% theo thứ tự chuẩn ICAO! Hãy bấm nghe và đọc to liền mạch cả câu.';
      speakBuiltBtn.classList.remove('hidden');
    } else {
      feedbackEl.textContent = '⚠ Thứ tự các khối chưa chuẩn công thức [Callsign → Đài → Thông tin → Huấn lệnh → Báo cáo]. Bấm "Làm lại" để ghép lại nhé.';
      speakBuiltBtn.classList.add('hidden');
    }
  } else {
    feedbackEl.textContent = `Đã chọn ${state.atcBuildOrder.length}/${sc.chunks.length} khối`;
    speakBuiltBtn.classList.add('hidden');
  }

  // Mode 3: Blind Speaking & Hearback
  document.getElementById('atc-blind-brief').textContent = sc.rawBrief;
  document.getElementById('atc-blind-model-text').textContent = sc.fullText;
  document.getElementById('atc-pilot-readback').textContent = `PILOT: “${sc.hearback.pilotReadback}”`;
  document.getElementById('atc-hearback-reason').textContent = `Phân tích Hearback: ${sc.hearback.errorReason}`;
  document.getElementById('atc-hearback-fix').textContent = sc.hearback.correction;
}

function startAtcMicCheck() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const outEl = document.getElementById('atc-mic-output');
  if (!SpeechRec) {
    outEl.classList.remove('hidden');
    outEl.innerHTML = 'Trình duyệt này chưa hỗ trợ nhận diện giọng nói (SpeechRecognition). Hãy dùng <strong>Chrome hoặc Microsoft Edge</strong>, hoặc tự đọc to rồi bấm <em>Hiện câu mẫu chuẩn</em> để đối chiếu.';
    return;
  }
  const rec = new SpeechRec();
  rec.lang = 'en-US';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  outEl.classList.remove('hidden');
  outEl.innerHTML = '🎙️ <strong>Đang nghe... Hãy nói to và liền mạch cả câu ATC bằng tiếng Anh!</strong>';

  rec.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    const sc = getActiveAtcScenario();
    const expectedWords = sc.fullText.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
    const spokenWords = transcript.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);

    const matched = [];
    const missed = [];
    expectedWords.forEach((ew) => {
      const hit = spokenWords.some((sw) => sw === ew || (ew.length >= 4 && levenshtein(sw, ew) <= 1) || (CANONICAL_NUM_ALIASES[ew]?.includes(sw)));
      if (hit) matched.push(ew);
      else missed.push(ew);
    });
    const pct = Math.round((matched.length / Math.max(1, expectedWords.length)) * 100);
    const badge = pct >= 85 ? '✓ Nói rất tốt!' : pct >= 60 ? '⚠ Khá ổn, còn sót vài từ' : '✗ Cần luyện thêm theo cụm nhịp';

    outEl.innerHTML = `
      <div><strong>${badge} (Khớp ${pct}% — ${matched.length}/${expectedWords.length} từ)</strong></div>
      <div style="margin-top:6px;"><strong>Bạn vừa nói:</strong> <code>${escapeHtml(transcript)}</code></div>
      ${missed.length ? `<div class="panel-subtitle" style="margin-top:4px;">Từ bị thiếu/lệch: <span style="color:var(--gold);">${escapeHtml(missed.join(', '))}</span></div>` : ''}
      <div class="panel-subtitle" style="margin-top:4px;">Câu chuẩn: <em>${escapeHtml(sc.fullText)}</em></div>
    `;
  };
  rec.onerror = (event) => {
    outEl.innerHTML = `Không thu được giọng nói (${escapeHtml(event.error)}). Kiểm tra quyền Micro của trình duyệt và thử lại.`;
  };
  rec.start();
}

/* ==================== INIT & EVENTS ==================== */
function init() {
  applyTheme(localStorage.getItem(STORAGE_THEME) || 'dark');
  updateClocks();
  setInterval(updateClocks, 1000);

  populateVoiceControls();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = populateVoiceControls;
  }
  document.getElementById('voice-select')?.addEventListener('change', (e) => {
    state.selectedVoiceName = e.target.value;
    localStorage.setItem(STORAGE_VOICE, state.selectedVoiceName);
  });
  document.getElementById('rate-select')?.addEventListener('change', (e) => {
    state.speechRate = Number(e.target.value) || 0.95;
    localStorage.setItem(STORAGE_RATE, String(state.speechRate));
  });

  renderNatoMini();
  refreshGlossaryView();
  renderActiveUnit();
  renderAtcView();
  generateDrill();
  renderMetarDrill();
  updateStats();

  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  // Top tabs
  document.querySelectorAll('.nav-pill').forEach((pill) => {
    pill.addEventListener('click', () => switchView(pill.dataset.view));
  });
  document.querySelectorAll('[data-jump-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.jumpView));
  });
  document.getElementById('btn-continue-unit')?.addEventListener('click', (e) => {
    const id = Number(e.currentTarget.dataset.nextUnitId || '1');
    state.activeUnitId = id;
    state.fcIndex = 0;
    state.fcFlipped = false;
    renderActiveUnit();
    switchView('units');
  });
  document.getElementById('brand-home')?.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('overview');
  });

  // Basics glossary filter
  document.querySelectorAll('#view-basics .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#view-basics .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.category = chip.dataset.cat || 'all';
      refreshGlossaryView();
    });
  });

  // Global search
  const searchInput = document.getElementById('quick-search');
  searchInput?.addEventListener('input', (e) => handleSearch(e.target.value));
  document.getElementById('btn-clear-search')?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    handleSearch('');
  });

  // Sample RT speak
  document.getElementById('btn-speak-rt')?.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    [
      ['Tan Son Nhat Tower, Vietnam 214, ready for departure runway 25R.', 1.04],
      ['Vietnam 214, Tan Son Nhat Tower, wind 240 degrees 8 knots, runway 25R cleared for take-off.', 0.93],
      ['Cleared for take-off runway 25R, Vietnam 214.', 1.04]
    ].forEach(([txt, pitch]) => {
      window.speechSynthesis.speak(createUtterance(txt, null, pitch, true));
    });
  });

  // Unit selector & mode tabs
  document.getElementById('unit-selector-grid')?.addEventListener('click', (e) => {
    const tile = e.target.closest('.unit-tile');
    if (!tile) return;
    state.activeUnitId = Number(tile.dataset.unitId);
    state.fcIndex = 0;
    state.fcFlipped = false;
    state.hideRole = null;
    renderActiveUnit();
  });

  document.querySelectorAll('.mode-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.unitMode = tab.dataset.mode;
      renderActiveUnit();
    });
  });

  // Flashcard controls
  document.getElementById('flashcard-box')?.addEventListener('click', () => {
    state.fcFlipped = !state.fcFlipped;
    renderActiveUnit();
  });
  document.getElementById('fc-prev')?.addEventListener('click', () => {
    const unit = getActiveUnit();
    state.fcIndex = (state.fcIndex - 1 + unit.vocab.length) % unit.vocab.length;
    state.fcFlipped = false;
    renderActiveUnit();
  });
  document.getElementById('fc-next')?.addEventListener('click', () => {
    const unit = getActiveUnit();
    state.fcIndex = (state.fcIndex + 1) % unit.vocab.length;
    state.fcFlipped = false;
    renderActiveUnit();
  });
  document.getElementById('fc-speak')?.addEventListener('click', () => {
    const unit = getActiveUnit();
    speakText(unit.vocab[state.fcIndex].term, 0.95);
  });
  document.getElementById('fc-toggle-mastered')?.addEventListener('click', () => {
    const unit = getActiveUnit();
    toggleMastered(`u${unit.id}:${unit.vocab[state.fcIndex].term}`);
  });

  // Speak phrase
  document.getElementById('unit-phrases-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-speak-phrase');
    if (!btn) return;
    const unit = getActiveUnit();
    const p = unit.phrases[Number(btn.dataset.phraseIdx)];
    if (p) speakText(p.phrase, null, 1.0, true);
  });

  // Dialogue controls
  document.getElementById('btn-play-dialogue')?.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const unit = getActiveUnit();
    unit.scenario.lines.forEach((line) => {
      window.speechSynthesis.speak(
        createUtterance(line.text, null, line.role === 'ATC' ? 0.92 : 1.06, true)
      );
    });
  });

  document.getElementById('btn-toggle-hide-atc')?.addEventListener('click', () => {
    state.hideRole = state.hideRole === 'ATC' ? null : 'ATC';
    renderActiveUnit();
  });
  document.getElementById('btn-toggle-hide-pilot')?.addEventListener('click', () => {
    state.hideRole = state.hideRole === 'PILOT' ? null : 'PILOT';
    renderActiveUnit();
  });

  // Quiz events
  document.getElementById('unit-quiz-container')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.quiz-opt');
    if (!btn || btn.disabled) return;
    const unit = getActiveUnit();
    const qIdx = Number(btn.dataset.qidx);
    const oIdx = Number(btn.dataset.oidx);
    if (!state.quizAnswers[unit.id]) state.quizAnswers[unit.id] = {};
    state.quizAnswers[unit.id][qIdx] = oIdx;
    renderUnitQuiz(unit);
  });

  document.getElementById('btn-reset-quiz')?.addEventListener('click', () => {
    const unit = getActiveUnit();
    delete state.quizAnswers[unit.id];
    renderUnitQuiz(unit);
  });

  // Click any term card or Home ICAO tile
  document.addEventListener('click', (e) => {
    const icaoTile = e.target.closest('.icao-tile');
    if (icaoTile?.dataset.icaoTts) {
      speakText(icaoTile.dataset.icaoTts, 0.9, 1.0, false);
      return;
    }
    const card = e.target.closest('.term-card');
    if (card?.dataset.key) {
      toggleMastered(card.dataset.key);
    }
  });

  document.getElementById('btn-toggle-icao-quiz')?.addEventListener('click', (e) => {
    const chart = document.getElementById('home-icao-chart');
    const masked = chart?.classList.toggle('icao-masked');
    e.currentTarget.textContent = masked ? 'Hiện lại phiên âm' : 'Ẩn phiên âm để tự nhẩm';
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
      e.preventDefault();
      searchInput?.focus();
    }
    if (e.code === 'Space' && state.view === 'units' && state.unitMode === 'flashcards' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'BUTTON') {
      e.preventDefault();
      state.fcFlipped = !state.fcFlipped;
      renderActiveUnit();
    }
  });

  // ATC Full-Sentence Fluency controls
  document.querySelectorAll('#atc-pos-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#atc-pos-chips .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.atcPosFilter = chip.dataset.pos || 'ALL';
      renderAtcView();
    });
  });

  document.getElementById('atc-scenario-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.atc-sc-btn');
    if (!btn) return;
    state.activeAtcId = btn.dataset.atcId;
    resetAtcBuild(getActiveAtcScenario());
    document.getElementById('atc-blind-model')?.classList.add('hidden');
    document.getElementById('atc-hearback-answer')?.classList.add('hidden');
    document.getElementById('atc-mic-output')?.classList.add('hidden');
    renderAtcView();
  });

  document.querySelectorAll('.atc-mode-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.atcMode = tab.dataset.atcMode;
      renderAtcView();
    });
  });

  document.getElementById('atc-chunks-row')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.chunk-pill');
    if (!pill) return;
    const sc = getActiveAtcScenario();
    const chunk = sc.chunks[Number(pill.dataset.chunkIdx)];
    if (chunk) speakText(chunk.text, 0.9, 0.95, true);
  });

  document.getElementById('btn-atc-speak-slow')?.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const sc = getActiveAtcScenario();
    sc.chunks.forEach((c) => {
      window.speechSynthesis.speak(createUtterance(c.text, 0.80, 0.95, true));
    });
  });

  document.getElementById('btn-atc-speak-normal')?.addEventListener('click', () => {
    const sc = getActiveAtcScenario();
    speakText(sc.fullText, null, 0.95, true);
  });

  document.getElementById('btn-atc-next-scenario')?.addEventListener('click', () => {
    const idx = ATC_SCENARIOS.findIndex((s) => s.id === state.activeAtcId);
    const next = ATC_SCENARIOS[(idx + 1) % ATC_SCENARIOS.length];
    state.activeAtcId = next.id;
    resetAtcBuild(next);
    renderAtcView();
  });

  document.getElementById('atc-build-pool')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.build-chip');
    if (!btn || btn.disabled) return;
    const chunk = state.atcShuffledChunks[Number(btn.dataset.poolSidx)];
    if (!chunk) return;
    state.atcBuildOrder.push(chunk.origIdx);
    renderAtcView();
  });

  document.getElementById('btn-atc-build-reset')?.addEventListener('click', () => {
    resetAtcBuild(getActiveAtcScenario());
    renderAtcView();
  });

  document.getElementById('btn-atc-build-speak')?.addEventListener('click', () => {
    speakText(getActiveAtcScenario().fullText, null, 0.95, true);
  });

  document.getElementById('btn-atc-mic')?.addEventListener('click', startAtcMicCheck);
  document.getElementById('btn-atc-toggle-model')?.addEventListener('click', () => {
    document.getElementById('atc-blind-model')?.classList.toggle('hidden');
  });
  document.getElementById('btn-atc-blind-hear')?.addEventListener('click', () => {
    speakText(getActiveAtcScenario().fullText, null, 0.95, true);
  });
  document.getElementById('btn-speak-pilot-rb')?.addEventListener('click', () => {
    speakText(getActiveAtcScenario().hearback.pilotReadback, null, 1.06, true);
  });
  document.getElementById('btn-reveal-hearback')?.addEventListener('click', () => {
    document.getElementById('atc-hearback-answer')?.classList.toggle('hidden');
  });
  document.getElementById('btn-speak-fix')?.addEventListener('click', () => {
    speakText(getActiveAtcScenario().hearback.correction, null, 0.94, true);
  });

  // Drills
  document.querySelectorAll('#drill-type-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#drill-type-chips .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.drillFilter = chip.dataset.drill || 'mix';
      generateDrill();
    });
  });

  const showDrillSolution = (html, statusClass = '') => {
    const solEl = document.getElementById('drill-solution');
    solEl.innerHTML = html;
    solEl.className = `drill-solution ${statusClass}`.trim();
  };

  document.getElementById('btn-drill-reveal')?.addEventListener('click', () => {
    showDrillSolution(`<strong>Đáp án chuẩn ICAO:</strong> ${escapeHtml(state.currentDrill.solution)}`);
  });

  const runDrillCheck = () => {
    const raw = document.getElementById('drill-answer-input').value;
    const res = gradeDrillAnswer(raw, state.currentDrill.acceptedForms || []);
    if (res.empty) {
      showDrillSolution('⚠ Hãy gõ câu trả lời của bạn vào ô trên trước khi bấm Kiểm tra.', 'grade-warn');
      return;
    }

    const tokenChips = res.details.map((d) =>
      `<span class="grade-chip ${d.ok ? 'ok' : 'bad'}">${d.ok ? '✓' : '✗'} ${escapeHtml(d.text)}</span>`
    ).join(' ');

    const extraNote = res.extraCount > 0 ? `<div class="panel-subtitle" style="margin-top:6px;">⚠ Có ${res.extraCount} từ dư ở cuối câu.</div>` : '';
    const minorNotes = res.notes.length ? `<div class="panel-subtitle" style="margin-top:6px;">💡 Châm chước chính tả: ${escapeHtml(res.notes.join(' • '))}</div>` : '';

    if (res.exactAll) {
      const verdict = res.notes.length
        ? `✓ ĐẠT — Châm chước lỗi chính tả nhẹ (${res.correctCount}/${res.expectedLen} từ)`
        : `✓ CHÍNH XÁC HOÀN TOÀN (${res.correctCount}/${res.expectedLen} từ)`;
      showDrillSolution(`
        <div class="grade-verdict pass">${verdict}</div>
        <div class="grade-tokens">${tokenChips}</div>
        ${minorNotes}
        <div class="panel-subtitle" style="margin-top:6px;">Chuẩn ICAO: <strong>${escapeHtml(state.currentDrill.solution)}</strong></div>
      `, res.notes.length ? 'grade-warn' : 'grade-pass');
    } else {
      showDrillSolution(`
        <div class="grade-verdict fail">✗ CHƯA ĐÚNG (Đúng ${res.correctCount}/${res.expectedLen} từ)</div>
        <div class="grade-tokens">${tokenChips}</div>
        ${extraNote}
        ${minorNotes}
        <div class="panel-subtitle" style="margin-top:6px;">Đáp án chuẩn ICAO: <strong>${escapeHtml(state.currentDrill.solution)}</strong></div>
      `, 'grade-fail');
    }
  };

  document.getElementById('btn-drill-check')?.addEventListener('click', runDrillCheck);
  document.getElementById('drill-answer-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runDrillCheck();
    }
  });
  document.getElementById('btn-drill-speak')?.addEventListener('click', () => {
    speakText(state.currentDrill.ttsText || state.currentDrill.prompt, null, 1.0, false);
  });
  document.getElementById('btn-drill-next')?.addEventListener('click', generateDrill);

  // METAR drill
  document.getElementById('btn-next-metar')?.addEventListener('click', () => {
    state.metarIndex = (state.metarIndex + 1) % METAR_SAMPLES.length;
    renderMetarDrill();
  });
  document.getElementById('btn-toggle-metar-ans')?.addEventListener('click', () => {
    document.getElementById('metar-breakdown-box')?.classList.toggle('hidden');
  });

  // Local PDF Loader
  document.getElementById('input-local-pdf')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const frame = document.getElementById('pdf-frame');
    frame.src = url;
    frame.classList.remove('hidden');
    document.getElementById('pdf-placeholder')?.classList.add('hidden');
  });

  // Export / Import Progress JSON
  document.getElementById('btn-export-progress')?.addEventListener('click', () => {
    const data = {
      mastered: [...state.mastered],
      unitQuizScores: state.unitQuizScores,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'vaa-atc-progress-backup.json';
    a.click();
  });

  document.getElementById('input-import-progress')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed.mastered)) {
          state.mastered = new Set(parsed.mastered);
          saveMastered();
        }
        if (parsed.unitQuizScores && typeof parsed.unitQuizScores === 'object') {
          state.unitQuizScores = parsed.unitQuizScores;
          localStorage.setItem(STORAGE_QUIZ, JSON.stringify(state.unitQuizScores));
        }
        updateStats();
        refreshGlossaryView();
        renderActiveUnit();
        alert('Khôi phục tiến độ học tập thành công!');
      } catch {
        alert('File JSON sao lưu không hợp lệ.');
      }
    };
    reader.readAsText(file);
  });
}

document.addEventListener('DOMContentLoaded', init);
