// Dữ liệu nền chuẩn ICAO (Doc 8400, Doc 9432, Doc 4444) để hiển thị & tra cứu trên giao diện chính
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
  { code: 'PAN-PAN', full: 'Urgency Signal', vi: 'Tín hiệu khẩn cấp (mức độ thấp hơn Mayday, chưa đe dọa tính mạng ngay)', cat: 'comms' },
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

const NATO_ALPHABET = [
  ['A', 'Alfa'], ['B', 'Bravo'], ['C', 'Charlie'], ['D', 'Delta'],
  ['E', 'Echo'], ['F', 'Foxtrot'], ['G', 'Golf'], ['H', 'Hotel'],
  ['I', 'India'], ['J', 'Juliett'], ['K', 'Kilo'], ['L', 'Lima'],
  ['M', 'Mike'], ['N', 'November'], ['O', 'Oscar'], ['P', 'Papa'],
  ['Q', 'Quebec'], ['R', 'Romeo'], ['S', 'Sierra'], ['T', 'Tango'],
  ['U', 'Uniform'], ['V', 'Victor'], ['W', 'Whiskey'], ['X', 'X-ray'],
  ['Y', 'Yankee'], ['Z', 'Zulu']
];

const STORAGE_MASTERED = 'vaa_atc_mastered_v1';
const STORAGE_THEME = 'vaa_atc_theme_v1';

const state = {
  category: 'all',
  mastered: new Set(JSON.parse(localStorage.getItem(STORAGE_MASTERED) || '[]'))
};

function updateClocks() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const zulu = `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}Z`;
  const local = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  const zEl = document.getElementById('zulu-clock');
  const lEl = document.getElementById('local-clock');
  if (zEl) zEl.textContent = zulu;
  if (lEl) lEl.textContent = local;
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

function renderGlossary(items, targetEl) {
  if (!targetEl) return;
  if (!items.length) {
    targetEl.innerHTML = '<p class="panel-subtitle">Không tìm thấy thuật ngữ phù hợp.</p>';
    return;
  }

  targetEl.innerHTML = items.map((item) => {
    const isDone = state.mastered.has(item.code);
    return `
      <article class="term-card ${isDone ? 'mastered' : ''}" data-code="${item.code}" tabindex="0" role="button" aria-pressed="${isDone}">
        <div class="term-head">
          <span class="term-code">${item.code}</span>
          <span class="term-check">${isDone ? '✓ Đã thuộc' : 'Đánh dấu'}</span>
        </div>
        <div class="term-full">${item.full}</div>
        <div class="term-vi">${item.vi}</div>
      </article>
    `;
  }).join('');
}

function refreshGlossaryView() {
  const grid = document.getElementById('glossary-grid');
  const filtered = state.category === 'all'
    ? ICAO_TERMS
    : ICAO_TERMS.filter((t) => t.cat === state.category);
  renderGlossary(filtered, grid);

  const statMastered = document.getElementById('stat-mastered');
  const statTerms = document.getElementById('stat-terms');
  if (statMastered) statMastered.textContent = String(state.mastered.size);
  if (statTerms) statTerms.textContent = String(ICAO_TERMS.length);
}

function toggleMastered(code) {
  if (!code) return;
  if (state.mastered.has(code)) {
    state.mastered.delete(code);
  } else {
    state.mastered.add(code);
  }
  localStorage.setItem(STORAGE_MASTERED, JSON.stringify([...state.mastered]));
  refreshGlossaryView();

  const searchInput = document.getElementById('quick-search');
  if (searchInput && searchInput.value.trim()) {
    handleSearch(searchInput.value);
  }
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

  const pool = [...ICAO_TERMS, ...VN_AIRPORTS];
  const matches = pool.filter((item) =>
    item.code.toLowerCase().includes(q) ||
    item.full.toLowerCase().includes(q) ||
    item.vi.toLowerCase().includes(q)
  );

  section?.classList.remove('hidden');
  if (count) count.textContent = `Tìm thấy ${matches.length} kết quả cho "${query.trim()}"`;
  renderGlossary(matches, grid);
}

function renderNatoMini() {
  const container = document.getElementById('nato-mini');
  if (!container) return;
  container.innerHTML = NATO_ALPHABET
    .map(([letter, word]) => `<span class="nato-chip"><strong>${letter}</strong> ${word}</span>`)
    .join('');
}

function speakSampleRT() {
  if (!('speechSynthesis' in window)) {
    alert('Trình duyệt của bạn chưa hỗ trợ đọc giọng nói (Web Speech API).');
    return;
  }

  window.speechSynthesis.cancel();
  const lines = [
    'Tan Son Nhat Tower, Vietnam two one four, ready for departure runway two fife right.',
    'Vietnam two one four, Tan Son Nhat Tower, wind two four zero degrees eight knots, runway two fife right cleared for take-off.',
    'Cleared for take-off runway two fife right, Vietnam two one four.'
  ];

  lines.forEach((text, index) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = index === 1 ? 1.05 : 0.98;
    utter.pitch = index === 1 ? 0.92 : 1.06;
    window.speechSynthesis.speak(utter);
  });
}

function setupNavigationFilters() {
  const pills = document.querySelectorAll('.nav-pill');
  const sections = document.querySelectorAll('[data-phase]');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;

      sections.forEach((sec) => {
        if (filter === 'all' || sec.dataset.phase === filter) {
          sec.classList.remove('hidden');
        } else {
          sec.classList.add('hidden');
        }
      });
    });
  });
}

function init() {
  const savedTheme = localStorage.getItem(STORAGE_THEME) || 'dark';
  applyTheme(savedTheme);

  updateClocks();
  setInterval(updateClocks, 1000);

  renderNatoMini();
  refreshGlossaryView();
  setupNavigationFilters();

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.category = chip.dataset.cat || 'all';
      refreshGlossaryView();
    });
  });

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.term-card');
    if (card?.dataset.code) {
      toggleMastered(card.dataset.code);
    }

    const actionBtn = e.target.closest('.module-action');
    if (actionBtn?.dataset.target) {
      document.querySelector('.nav-pill[data-filter="all"]')?.click();
      document.getElementById(actionBtn.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
      e.preventDefault();
      document.getElementById('quick-search')?.focus();
    }
    if (e.key === 'Enter' && e.target.classList?.contains('term-card')) {
      toggleMastered(e.target.dataset.code);
    }
  });

  const searchInput = document.getElementById('quick-search');
  searchInput?.addEventListener('input', (e) => handleSearch(e.target.value));

  document.getElementById('btn-clear-search')?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    handleSearch('');
  });

  document.getElementById('btn-start-focus')?.addEventListener('click', () => {
    document.querySelector('.nav-pill[data-filter="all"]')?.click();
    document.getElementById('reference-panel')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('btn-open-reference')?.addEventListener('click', () => {
    document.querySelector('.nav-pill[data-filter="reference"]')?.click();
  });

  document.getElementById('btn-speak-rt')?.addEventListener('click', speakSampleRT);
}

document.addEventListener('DOMContentLoaded', init);
