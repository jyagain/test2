// Attraction Database
const attractions = [
  {
    id: "samseonggung",
    title: "신비로운 청학동 삼성궁",
    category: "culture",
    short: "지리산 자락에 자리 잡은 돌성과 신비로운 호수의 성전",
    long: "묵계리 청학동에 위치한 삼성궁은 한풀선사가 오랜 세월 고조선 시대의 소도를 복원하기 위해 쇠와 돌을 쌓아 만든 신비로운 돌성입니다. 정교하게 쌓아 올린 수많은 돌탑과 에메랄드빛 호수, 독특한 고대 가옥들이 어우러져 마치 한국 신화 속 세계에 들어온 듯한 웅장하고 신비로운 분위기를 자아냅니다.",
    location: "경상남도 하동군 청암면 삼성궁길 86",
    hours: "08:30 - 18:00 (하절기 4월~11월) / 08:30 - 17:00 (동절기 12월~3월)",
    fee: "성인 7,000원 / 청소년 4,000원 / 어린이 3,000원",
    transit: "하동버스터미널에서 청암/삼성궁 방면 버스를 타고 종점(삼성궁 정류장)에서 하차.",
    image: "assets/hadong_samseonggung.png",
    tags: ["신비로운", "포토존", "돌탑길"],
    reviews: [
      { name: "Jessica M. (미국)", stars: 5, text: "정말 놀라울 정도로 신비로운 곳이에요! 아침 안개가 낄 때 방문했더니 호수와 돌탑이 신화 속의 한 장면 같았습니다." },
      { name: "Hiroto Y. (일본)", stars: 4, text: "평화롭고 장엄한 수작업 돌탑들에 감탄했습니다. 운동화나 걷기 편한 신발을 신고 오는 걸 추천합니다." }
    ]
  },
  {
    id: "ssanggyesa",
    title: "지리산 천년고찰 쌍계사",
    category: "culture",
    short: "지리산의 맑은 계곡과 웅장한 목조 전각들이 숨 쉬는 723년 창건 사찰",
    long: "삼국시대 신라 성덕왕 때 창건된 유서 깊은 사찰로, 서산대사의 부도와 진감선사 대공탑비 등 수많은 불교 문화재를 보유하고 있습니다. 절 옆을 흐르는 맑은 계곡 물소리와 사찰을 둘러싼 울창한 지리산 숲이 마음의 안식을 주며, 우리나라 최초의 차 시배지와도 인접해 있습니다.",
    location: "경상남도 하동군 화개면 쌍계사길 59",
    hours: "08:00 - 18:00",
    fee: "무료 (문화재관람료 면제)",
    transit: "하동버스터미널 또는 화개장터에서 쌍계사 방면 시내버스 탑승 후 종점 하차.",
    image: "assets/hadong_tea.png",
    tags: ["사찰", "템플스테이", "역사유적"],
    reviews: [
      { name: "Li Wei (중국)", stars: 5, text: "계곡 물소리를 들으며 사찰 경내를 걷는 것만으로도 힐링이 됩니다. 고즈넉하고 너무 좋네요." },
      { name: "Emma B. (영국)", stars: 4, text: "역사적인 유물들이 많이 있어 유익했습니다. 근처 야생 찻집에서 차를 맛보고 방문하기 완벽한 코스입니다." }
    ]
  },
  {
    id: "starway",
    title: "스타웨이 하동 스카이워크",
    category: "nature",
    short: "평사리 들판과 섬진강을 150m 높이에서 조망하는 하늘길",
    long: "섬진강 수면으로부터 150m 상공에 별 모양으로 디자인된 스카이워크입니다. 평사리 무딤이 들판의 황금빛 전경과 굽이쳐 흐르는 섬진강, 그리고 지리산의 웅장한 봉우리들을 한눈에 담을 수 있는 하동의 대표적인 뷰포인트입니다.",
    location: "경상남도 하동군 악양면 섬진강대로 3358-1",
    hours: "09:30 - 18:00",
    fee: "성인 3,000원 / 청소년 2,000원",
    transit: "하동버스터미널에서 악양 방면 버스 탑승 후 평사리에서 하차, 도보 또는 택시로 산길 이동.",
    image: "assets/hadong_hero.png",
    tags: ["전망좋은", "인생샷", "강바람"],
    reviews: [
      { name: "Robert K. (독일)", stars: 5, text: "전망이 끝내줍니다! 전망대 옆 카페에서 따뜻한 하동 차를 마시며 여유롭게 흐르는 강을 바라보는 시간이 최고였습니다." },
      { name: "Sophia L. (싱가포르)", stars: 5, text: "바닥이 투명한 유리 구간은 짜릿하면서도 스릴 만점이었어요. 사진 찍기 정말 좋은 장소입니다." }
    ]
  },
  {
    id: "hwagae-market",
    title: "영호남의 화합 전통 화개장터",
    category: "culture",
    short: "지리산 산나물과 전통 먹거리가 가득한 영호남의 화합 전통시장",
    long: "경상남도 하동과 전라남도 구례를 잇는 다리 옆에 위치하여, 영남과 호남의 교류 및 화합을 상징하는 유서 깊은 전통 장터입니다. 초가집 형태의 장터 골목에서는 지리산에서 채취한 산나물, 약초, 야생 녹차를 비롯하여 참게탕, 은어튀김 같은 섬진강 먹거리가 가득합니다.",
    location: "경상남도 하동군 화개면 쌍계로 15",
    hours: "09:00 - 18:00 (점포마다 상이)",
    fee: "무료 입장",
    transit: "하동터미널에서 화개 방면 버스 탑승(약 30분 소요), 화개버스터미널 건너편 도보 이동.",
    image: "assets/hadong_tea.png",
    tags: ["먹거리", "쇼핑", "전통시장"],
    reviews: [
      { name: "Chloe D. (호주)", stars: 4, text: "활력 넘치고 구경거리가 많아요. 현지 음식인 은어 튀김을 먹어봤는데 바삭하고 맛있었습니다. 하동 찻잎도 저렴하게 샀어요." },
      { name: "김민호 (서울)", stars: 4, text: "추억을 불러일으키는 장터의 정취가 좋습니다. 섬진강 참게탕이나 재첩국수를 파는 식당들이 많아 점심 해결하기 좋습니다." }
    ]
  },
  {
    id: "flyway-zipwire",
    title: "금오산 하동 코리아 짚와이어",
    category: "adventure",
    short: "해발 849m 금오산에서 다도해를 내려다보며 활강하는 하강 레저스포츠",
    long: "총 길이 3.18km로 아시아에서 손꼽히는 최장 길이를 자랑하며 최고 속도 120km/h로 날아 내려가는 짜릿한 액티비티입니다. 금오산 정상에서 출발해 다도해의 아름다운 크고 작은 섬들과 푸른 바다의 조망을 온몸으로 만끽하며 질주하는 환상적인 활강 코스입니다.",
    location: "경상남도 하동군 금남면 경충로 493-9",
    hours: "09:00 - 17:00 (사전 예약 필수)",
    fee: "평일 성인 30,000원 / 주말 성인 35,000원",
    transit: "하동역/터미널에서 금남면 방면 버스 또는 택시 탑승 (차량 이용 시 약 25분 소요).",
    image: "assets/hadong_samseonggung.png",
    tags: ["액티비티", "스릴만점", "바다조망"],
    reviews: [
      { name: "Alex R. (캐나다)", stars: 5, text: "진정한 아드레날린을 느낄 수 있는 곳! 바다와 산 위를 활강하는 기분은 평생 잊지 못할 추억이 될 것입니다." },
      { name: "Sunita S. (인도)", stars: 5, text: "안전 수칙을 철저히 안내해 주어 안심하고 탔습니다. 주말은 예약이 빨리 차니 몇 주 전에 미리 하세요!" }
    ]
  },
  {
    id: "choi-champan",
    title: "소설 토지의 무대 최참판댁 한옥마을",
    category: "culture",
    short: "대하소설 '토지'의 배경이자 조선시대 전통 양반가의 생활상을 복원한 한옥마을",
    long: "박경리 작가의 대하소설 '토지' 속 최참판댁 일가의 무대를 현실에 그대로 고증하여 복원한 곳입니다. 평사리의 광활한 들판을 굽어보는 야트막한 언덕에 솟을대문과 사랑채, 안채 등이 정갈한 한옥 건축을 보여주며, 소설 민속 박물관 및 다양한 한옥 전통 체험을 즐길 수 있습니다.",
    location: "경상남도 하동군 악양면 평사리길 76",
    hours: "09:00 - 18:00",
    fee: "어른 2,000원 / 청소년 1,500원 / 어린이 1,000원",
    transit: "하동터미널에서 악양 방면 시내버스를 타고 최참판댁 정류장에서 하차.",
    image: "assets/hadong_tea.png",
    tags: ["한옥", "촬영지", "토지길"],
    reviews: [
      { name: "David P. (프랑스)", stars: 5, text: "한옥의 곡선 미학이 돋보이는 훌륭한 장소입니다. 넓게 펼쳐진 논뷰가 마음을 차분하게 만들어 주네요." },
      { name: "Yuki S. (일본)", stars: 4, text: "조선시대 백성들의 초가집과 양반가의 큰 기와집을 비교하며 둘러볼 수 있어 뜻깊은 역사 투어였습니다." }
    ]
  },
  {
    id: "cherry-blossom-road",
    title: "화개장터 십리벚꽃길",
    category: "nature",
    short: "화개장터에서 쌍계사까지 4km에 달하는 하동 최고의 벚꽃 터널",
    long: "화개장터에서 쌍계사로 들어가는 길목에 수십 년 된 아름드리 벚나무들이 길가에 길게 늘어선 곳입니다. 매년 3월 말에서 4월 초 벚꽃이 만개하면 마치 새하얀 눈 터널 속을 걷는 것 같은 장관을 이룹니다. 사랑하는 연인이 손을 잡고 걸으면 백년해로한다고 하여 일명 '혼례길'로도 잘 알려져 있습니다.",
    location: "경상남도 하동군 화개면 쌍계로 일원",
    hours: "연중무휴 상시 개방 (봄꽃 시즌 최적)",
    fee: "무료",
    transit: "화개버스터미널에서 도보로 진입 가능. 축제 기간에는 교통이 혼잡하므로 도보 이동을 강력 추천합니다.",
    image: "assets/hadong_hero.png",
    tags: ["봄꽃축제", "커플코스", "인생샷"],
    reviews: [
      { name: "Marie T. (벨기에)", stars: 5, text: "살면서 본 벚꽃길 중 단연 최고였습니다! 밤에는 오색 조명이 켜져 몽환적인 벚꽃 비를 볼 수 있어요." },
      { name: "John D. (미국)", stars: 5, text: "붐비긴 하지만 도로를 가득 채운 거대한 벚꽃 지붕은 말문이 막힐 만큼 장엄합니다. 하동 봄 여행 필수 코스!" }
    ]
  },
  {
    id: "rail-bike",
    title: "북천역 코스모스 하동 레일바이크",
    category: "adventure",
    short: "가을 코스모스와 LED 레이저 터널이 펼쳐지는 테마 기찻길 자전거",
    long: "폐선된 경전선 구간을 활용하여 운행 중인 레일바이크로, 복합 문화 테마가 융합된 레저 시설입니다. 북천역에서 출발해 드넓은 들판과 계곡, 그리고 화려한 LED 조명과 미디어 아트로 꾸며진 쿨 터널을 통과하며 여유롭게 발을 구르고 하동의 시골 풍경을 즐길 수 있어 연인과 가족들에게 인기가 많습니다.",
    location: "경상남도 하동군 북천면 경서대로 2446-1",
    hours: "09:00 - 17:30 (회차별 출발 시간표 확인 요망)",
    fee: "2인승 30,000원 / 4인승 40,000원",
    transit: "경전선 무궁화호를 타고 북천역에서 하차하여 대합실 밖 레일바이크 승강장으로 이동.",
    image: "assets/hadong_samseonggung.png",
    tags: ["철길자전거", "가족여행", "이색체험"],
    reviews: [
      { name: "Katarina H. (스웨덴)", stars: 4, text: "완만한 내리막길이 많아 페달을 크게 밟지 않아도 시원하게 달릴 수 있어 즐거웠습니다. 터널 안 레이저쇼도 멋져요." },
      { name: "이태웅 (한국)", stars: 5, text: "가을에 방문하면 흐드러진 코스모스와 메밀꽃 밭을 관통해서 달릴 수 있습니다. 최고의 힐링 체험이었어요." }
    ]
  }
];

// Display Category Translator Map
const categoryTranslation = {
  'culture': '문화/역사',
  'nature': '자연/힐링',
  'adventure': '레저/액티비티',
  'custom': '사용자 일정'
};

// App States
let activeSection = 'home';
let currentPlannerDay = 1;
let userItinerary = {
  day1: [],
  day2: [],
  day3: []
};

// INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // Load Itinerary from local storage
  loadItineraryFromStorage();

  // Populate UI Components
  renderAttractions(attractions);
  renderPlannerSidebar();
  renderItineraryTimeline();

  // Theme configuration
  initTheme();

  // Start live widgets
  updateLocalTime();
  setInterval(updateLocalTime, 60000);
  initWeatherWidget();

  // Sticky header event
  window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Language Menu dropdown click outside listener
  const langBtn = document.getElementById('lang-btn');
  const langMenu = document.getElementById('lang-menu');
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langMenu.classList.toggle('show');
  });
  document.addEventListener('click', () => {
    langMenu.classList.remove('show');
  });
});

// SECTION NAVIGATION (SPA)
function switchSection(sectionId) {
  // Update state
  activeSection = sectionId;

  // Toggle active class on pages
  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.remove('active');
  });
  const activePage = document.getElementById(sectionId);
  if (activePage) {
    activePage.classList.add('active');
  }

  // Update navigation link highlights
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${sectionId}`) {
      link.classList.add('active');
    }
  });

  // Scroll to top of main content smoothly
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  // Close mobile menu if open
  document.querySelector('.nav-links').classList.remove('mobile-active');
}

// Mobile Hamburger Menu
function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('mobile-active');
  
  // Inline styling toggle for mobile menu container
  if (navLinks.classList.contains('mobile-active')) {
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.left = '24px';
    navLinks.style.right = '24px';
    navLinks.style.padding = '20px';
    navLinks.style.borderRadius = 'var(--radius-md)';
    navLinks.style.background = 'var(--bg-secondary)';
    navLinks.style.border = '1px solid var(--border-color)';
    navLinks.style.boxShadow = 'var(--shadow-lg)';
    navLinks.style.gap = '16px';
  } else {
    navLinks.removeAttribute('style');
  }
}

// THEME CONFIGURATION
function initTheme() {
  const themeBtn = document.getElementById('theme-btn');
  const savedTheme = localStorage.getItem('theme') || 'light';
  
  setTheme(savedTheme);

  themeBtn.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });
}

function setTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  
  const themeBtn = document.getElementById('theme-btn');
  if (theme === 'dark') {
    themeBtn.innerHTML = '<i data-lucide="sun"></i>';
  } else {
    themeBtn.innerHTML = '<i data-lucide="moon"></i>';
  }
  lucide.createIcons();
}

// LANGUAGE SWITCHER
function changeLang(lang) {
  alert(`언어가 변경되었습니다: ${lang.toUpperCase()}.\n현재 이 사이트는 한국어를 기본 제공 언어로 서비스 중입니다.`);
}

// LIVE WIDGETS
function updateLocalTime() {
  const timeElement = document.getElementById('local-time');
  const options = { 
    timeZone: 'Asia/Seoul', 
    hour: '2-digit', 
    minute: '2-digit', 
    hour12: true 
  };
  const formatter = new Intl.DateTimeFormat('ko-KR', options);
  timeElement.textContent = formatter.format(new Date());
}

function initWeatherWidget() {
  const tempElement = document.getElementById('weather-temp');
  const weatherIcon = document.getElementById('weather-icon');
  
  // Seasonal mock temperature for Hadong
  const currentMonth = new Date().getMonth(); // 0 = Jan, 6 = Jul
  let temp = 22.0;
  let weatherCondition = 'sun';
  
  if (currentMonth >= 5 && currentMonth <= 8) {
    // Summer (Jun-Sep)
    temp = (25 + Math.random() * 6).toFixed(1);
    weatherCondition = Math.random() > 0.4 ? 'cloud-sun' : 'sun';
  } else if (currentMonth >= 11 || currentMonth <= 1) {
    // Winter (Dec-Feb)
    temp = (-2 + Math.random() * 7).toFixed(1);
    weatherCondition = 'snowflake';
  } else {
    // Spring / Autumn (Mar-May, Oct-Nov)
    temp = (12 + Math.random() * 8).toFixed(1);
    weatherCondition = 'sun';
  }

  tempElement.textContent = `${temp}°C`;
  
  // Set lucide icon
  weatherIcon.innerHTML = `<i data-lucide="${weatherCondition}"></i>`;
  lucide.createIcons();
}

// RENDER ATTRACTIONS
function renderAttractions(items) {
  const grid = document.getElementById('attractions-grid');
  grid.innerHTML = '';

  if (items.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--text-secondary);">검색 결과에 맞는 관광지가 없습니다.</div>`;
    return;
  }

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'attraction-card';
    const translatedCategory = categoryTranslation[item.category] || item.category.toUpperCase();
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${item.image}" alt="${item.title}" class="card-img">
        <span class="card-badge">${translatedCategory}</span>
        <div class="card-actions-overlay">
          <button class="card-action-btn" title="일정표에 추가" onclick="addToItineraryFromCard('${item.id}')">
            <i data-lucide="plus"></i>
          </button>
        </div>
      </div>
      <div class="card-body">
        <h3>${item.title}</h3>
        <p>${item.short}</p>
        <div class="card-footer">
          <span class="card-tag"><i data-lucide="tag" style="width: 14px; height:14px;"></i> ${item.tags[0]}</span>
          <button class="card-link" onclick="openModal('${item.id}')">자세히 보기 <i data-lucide="arrow-right" style="width: 14px; height:14px;"></i></button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  lucide.createIcons();
}

// FILTER & SEARCH ATTRACTIONS
function filterByTag(category, btn) {
  // Update active button styling
  const buttons = btn.parentElement.querySelectorAll('.filter-btn');
  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Filter logic
  let filtered = attractions;
  if (category !== 'all') {
    filtered = attractions.filter(item => item.category === category);
  }

  // Clear search box
  document.getElementById('attraction-search-input').value = '';
  
  renderAttractions(filtered);
}

function handleSearch() {
  const query = document.getElementById('attraction-search-input').value.toLowerCase().trim();
  
  // Keep active category in mind
  const activeBtn = document.querySelector('.filter-group .filter-btn.active');
  const activeCategory = activeBtn ? activeBtn.innerText.toLowerCase() : 'all';

  let filtered = attractions;
  
  // Categorized filter
  if (activeCategory.includes('자연') || activeCategory.includes('힐링')) {
    filtered = attractions.filter(item => item.category === 'nature');
  } else if (activeCategory.includes('문화') || activeCategory.includes('역사')) {
    filtered = attractions.filter(item => item.category === 'culture');
  } else if (activeCategory.includes('레저') || activeCategory.includes('액티비티')) {
    filtered = attractions.filter(item => item.category === 'adventure');
  }

  // Query filter
  if (query !== '') {
    filtered = filtered.filter(item => 
      item.title.toLowerCase().includes(query) || 
      item.short.toLowerCase().includes(query) || 
      item.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }

  renderAttractions(filtered);
}

// HERO SEARCH WIDGET LOGIC
function handleHeroSearch(event) {
  if (event.key === 'Enter') {
    triggerHeroSearch();
  }
}

function triggerHeroSearch() {
  const query = document.getElementById('hero-search').value.trim();
  if (query === '') return;

  // Jump to explore page
  switchSection('explore');

  // Reset category filters to All
  const allFilterBtn = document.querySelector('.filter-group button:first-child');
  if (allFilterBtn) {
    const buttons = allFilterBtn.parentElement.querySelectorAll('.filter-btn');
    buttons.forEach(b => b.classList.remove('active'));
    allFilterBtn.classList.add('active');
  }

  // Fill in search input and trigger search
  const exploreSearchInput = document.getElementById('attraction-search-input');
  exploreSearchInput.value = query;
  
  handleSearch();
}

// DETAILS MODAL
function openModal(itemId) {
  const item = attractions.find(att => att.id === itemId);
  if (!item) return;

  document.getElementById('modal-hero-img').src = item.image;
  document.getElementById('modal-hero-img').alt = item.title;
  document.getElementById('modal-tag').textContent = categoryTranslation[item.category] || item.category.toUpperCase();
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-desc').textContent = item.long;
  
  document.getElementById('modal-info-loc').textContent = item.location;
  document.getElementById('modal-info-hours').textContent = item.hours;
  document.getElementById('modal-info-fee').textContent = item.fee;
  document.getElementById('modal-info-transit').textContent = item.transit;

  // Render Reviews
  const reviewsContainer = document.getElementById('modal-reviews-list');
  reviewsContainer.innerHTML = '';
  item.reviews.forEach(rev => {
    const starsMarkup = '★'.repeat(rev.stars) + '☆'.repeat(5 - rev.stars);
    const revCard = document.createElement('div');
    revCard.className = 'review-item';
    revCard.innerHTML = `
      <div class="review-header">
        <span class="reviewer-name">${rev.name}</span>
        <span class="review-stars">${starsMarkup}</span>
      </div>
      <p class="review-text">"${rev.text}"</p>
    `;
    reviewsContainer.appendChild(revCard);
  });

  const modal = document.getElementById('detail-modal');
  modal.classList.add('show');
  document.body.style.overflow = 'hidden'; // Lock background scrolling
  
  lucide.createIcons();
}

// Closing modal
function closeModal() {
  const modal = document.getElementById('detail-modal');
  modal.classList.remove('show');
  document.body.style.overflow = ''; // Unlock scrolling
}

// ESC Key press closes modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// Closing modal on overlay click
document.getElementById('detail-modal').addEventListener('click', (e) => {
  if (e.target.id === 'detail-modal') {
    closeModal();
  }
});


// TEA MATCHING QUIZ
let quizAnswers = {};

function nextQuizStep(currentStep, choice) {
  quizAnswers[`step${currentStep}`] = choice;
  
  // Hide current step
  document.getElementById(`quiz-step-${currentStep}`).classList.remove('active');
  
  // Show next step
  const nextStep = currentStep + 1;
  document.getElementById(`quiz-step-${nextStep}`).classList.add('active');
}

function finishQuiz(choice) {
  quizAnswers['step3'] = choice;
  
  // Hide step 3
  document.getElementById('quiz-step-3').classList.remove('active');
  
  // Calculate recommended tea
  const taste = quizAnswers.step1;
  const mood = quizAnswers.step2;
  const time = quizAnswers.step3;

  let recommendedTeaName = "하동 세작 녹차 (Sejak)";
  let recommendedTeaDesc = "5월 초에 수확한 찻잎으로 만든 세작은 파릇파릇한 녹색의 신선함과 은은하게 고소한 맛이 조화를 이루는 대중적이고 고급스러운 차입니다. 마음을 차분히 정리해 주는 세작으로 싱그러움을 느껴보세요.";
  let tip = "70~80°C의 따뜻한 물에서 정확히 1분 30초 동안 우려낼 때 가장 싱그럽고 떫지 않은 맛을 감상할 수 있습니다.";

  if (taste === 'mild-sweet' || mood === 'chill') {
    recommendedTeaName = "하동 우전 녹차 (Woojeon)";
    recommendedTeaDesc = "봄비가 내리기 전(4월 말) 아주 여린 찻잎을 정성스럽게 채엽하여 만든 우전은 가장 귀한 명차로 분류됩니다. 부드러운 단맛과 고소한 버터 같은 향이 특징이며, 천천히 향을 음미하기에 완벽합니다.";
    tip = "우전 찻잎은 매우 섬세합니다. 60~70°C의 부드러운 온도에서 약 2분간 연하게 우려 부드러운 고유의 단맛을 느껴보세요.";
  } else if (taste === 'robust-savory' || time === 'night') {
    recommendedTeaName = "하동 잭살차 / 발효 황차 (Hwangcha)";
    recommendedTeaDesc = "하동의 전통 발효차인 잭살(황차)은 고운 호박색 빛깔을 띱니다. 볶은 통곡물, 달콤한 곶감, 그을린 나무 향이 은은하게 나며 떫은맛이 없고 위를 따뜻하게 다독여주어 저녁 식사 후 소화를 돕는 데 좋습니다.";
    tip = "90°C 내외의 뜨거운 물에서 2~3분간 진하게 우려 드세요. 전통 벌꿀 쿠키(약과) 등과 곁들여 마시면 더욱 맛있습니다.";
  } else if (taste === 'fresh-grassy' && mood === 'active') {
    recommendedTeaName = "하동 야생 돌맷돌 말차 (Matcha)";
    recommendedTeaDesc = "야생 차밭의 고품질 세작 엽을 고대 맷돌 방식으로 곱게 갈아 만든 100% 분말 녹차입니다. 엽록소와 항산화 물질이 풍부하며 집중력을 향상하고 상쾌한 하루의 활력을 충전해 줍니다.";
    tip = "넓은 대접에 80°C의 물을 붓고 전통 대나무 거품기(차선)를 이용해 손목 스냅으로 격불하여 고운 거품을 내어 드세요.";
  }

  // Set result fields
  document.getElementById('res-tea-name').innerHTML = `<i data-lucide="cup-soda"></i> ${recommendedTeaName}`;
  document.getElementById('res-tea-desc').innerHTML = `${recommendedTeaDesc}<br><br><strong>최적의 우림법:</strong> ${tip}`;
  
  // Show result step
  document.getElementById('quiz-result-view').classList.add('active');
  
  lucide.createIcons();
}

function resetTeaQuiz() {
  quizAnswers = {};
  
  // Hide result
  document.getElementById('quiz-result-view').classList.remove('active');
  
  // Reset steps displays
  document.getElementById('quiz-step-2').classList.remove('active');
  document.getElementById('quiz-step-3').classList.remove('active');
  
  // Show step 1
  document.getElementById('quiz-step-1').classList.add('active');
}


// TRIP PLANNER LOGIC
function renderPlannerSidebar() {
  const sidebarList = document.getElementById('sidebar-attractions-list');
  sidebarList.innerHTML = '';

  attractions.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.className = 'sidebar-attraction-item';
    itemCard.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="sidebar-item-img">
      <div class="sidebar-item-info">
        <h4>${item.title}</h4>
        <p>${categoryTranslation[item.category] || item.category.toUpperCase()}</p>
      </div>
      <button class="sidebar-add-btn" title="일정에 추가" onclick="addToItinerary('${item.id}')">
        <i data-lucide="plus"></i>
      </button>
    `;
    sidebarList.appendChild(itemCard);
  });
  lucide.createIcons();
}

function addToItinerary(itemId) {
  const item = attractions.find(att => att.id === itemId);
  if (!item) return;

  // Add item copy with a unique instance ID to support adding the same place twice
  const dayKey = `day${currentPlannerDay}`;
  const plannedItem = {
    instanceId: `${item.id}-${Date.now()}`,
    id: item.id,
    title: item.title,
    image: item.image,
    category: categoryTranslation[item.category] || item.category,
    note: "",
    custom: false
  };

  userItinerary[dayKey].push(plannedItem);
  saveItineraryToStorage();
  renderItineraryTimeline();
}

function addToItineraryFromCard(itemId) {
  addToItinerary(itemId);
  alert(`"${attractions.find(a=>a.id===itemId).title}" 관광지가 일정 플래너 ${currentPlannerDay}일차에 추가되었습니다!`);
}

function addCustomPlannerItem() {
  const input = document.getElementById('custom-item-input');
  const text = input.value.trim();
  if (text === '') return;

  const dayKey = `day${currentPlannerDay}`;
  const customItem = {
    instanceId: `custom-${Date.now()}`,
    id: 'custom',
    title: text,
    image: 'assets/hadong_hero.png', // Default cover for custom events
    category: '사용자 일정',
    note: "",
    custom: true
  };

  userItinerary[dayKey].push(customItem);
  input.value = '';
  saveItineraryToStorage();
  renderItineraryTimeline();
}

function removeTimelineItem(instanceId) {
  const dayKey = `day${currentPlannerDay}`;
  userItinerary[dayKey] = userItinerary[dayKey].filter(item => item.instanceId !== instanceId);
  saveItineraryToStorage();
  renderItineraryTimeline();
}

function moveTimelineItem(instanceId, direction) {
  const dayKey = `day${currentPlannerDay}`;
  const list = userItinerary[dayKey];
  const idx = list.findIndex(item => item.instanceId === instanceId);
  if (idx === -1) return;

  const targetIdx = idx + direction;
  // Bounds check
  if (targetIdx < 0 || targetIdx >= list.length) return;

  // Swap elements
  const temp = list[idx];
  list[idx] = list[targetIdx];
  list[targetIdx] = temp;

  saveItineraryToStorage();
  renderItineraryTimeline();
}

function updateTimelineItemNote(instanceId, noteValue) {
  const dayKey = `day${currentPlannerDay}`;
  const item = userItinerary[dayKey].find(it => it.instanceId === instanceId);
  if (item) {
    item.note = noteValue;
    saveItineraryToStorage();
  }
}

function switchPlannerDay(dayNum) {
  currentPlannerDay = dayNum;
  
  // Highlight tab button
  const tabs = document.querySelectorAll('.day-tabs .day-tab');
  tabs.forEach((tab, index) => {
    if (index === dayNum - 1) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  renderItineraryTimeline();
}

function renderItineraryTimeline() {
  const container = document.getElementById('timeline-container');
  container.innerHTML = '';

  const dayKey = `day${currentPlannerDay}`;
  const plannedList = userItinerary[dayKey];

  if (!plannedList || plannedList.length === 0) {
    container.innerHTML = `
      <div class="timeline-empty-state">
        <i data-lucide="calendar-plus"></i>
        <p>일정표가 비어 있습니다. 왼쪽 카탈로그에서 가고 싶은 하동의 명소를 선택하거나 직접 할 일(예: 호텔 체크인, 기차 탑승 등)을 추가하여 ${currentPlannerDay}일차 일정을 채워보세요.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  plannedList.forEach((item, index) => {
    const timeCard = document.createElement('div');
    timeCard.className = 'timeline-item';
    timeCard.innerHTML = `
      <div class="timeline-node"></div>
      <div class="timeline-card">
        <img src="${item.image}" alt="${item.title}" class="timeline-img">
        <div class="timeline-details">
          <h4>${item.title}</h4>
          <p style="font-size: 0.75rem; text-transform: uppercase; color: var(--primary); font-weight:700;">${item.category}</p>
          <input type="text" class="timeline-input" placeholder="세부 메모 추가 (예: 이동 방법, 예약 번호, 준비물)..." value="${item.note || ''}" oninput="updateTimelineItemNote('${item.instanceId}', this.value)">
        </div>
        <div class="timeline-controls">
          <button class="timeline-ctrl-btn" title="위로 이동" onclick="moveTimelineItem('${item.instanceId}', -1)">
            <i data-lucide="chevron-up"></i>
          </button>
          <button class="timeline-ctrl-btn" title="아래로 이동" onclick="moveTimelineItem('${item.instanceId}', 1)">
            <i data-lucide="chevron-down"></i>
          </button>
          <button class="timeline-ctrl-btn btn-delete" title="삭제" onclick="removeTimelineItem('${item.instanceId}')">
            <i data-lucide="x"></i>
          </button>
        </div>
      </div>
    `;
    container.appendChild(timeCard);
  });
  lucide.createIcons();
}

function clearItinerary() {
  if (confirm(`정말로 ${currentPlannerDay}일차의 모든 일정을 초기화하시겠습니까?`)) {
    const dayKey = `day${currentPlannerDay}`;
    userItinerary[dayKey] = [];
    saveItineraryToStorage();
    renderItineraryTimeline();
  }
}

function printItinerary() {
  window.print();
}

// STORAGE ACTIONS
function saveItineraryToStorage() {
  localStorage.setItem('hadong_itinerary', JSON.stringify(userItinerary));
}

function loadItineraryFromStorage() {
  const saved = localStorage.getItem('hadong_itinerary');
  if (saved) {
    try {
      userItinerary = JSON.parse(saved);
    } catch(e) {
      console.error("Itinerary load failed, using default state", e);
    }
  }
}


// ACCORDION UTILITIES
function toggleAccordion(element) {
  element.classList.toggle('active');
  
  const content = element.querySelector('.accordion-content');
  if (element.classList.contains('active')) {
    content.style.maxHeight = content.scrollHeight + 'px';
  } else {
    content.style.maxHeight = '0px';
  }
}


// TEXT-TO-SPEECH Survival Korean phrases
function speakPhrase(text, cardElement) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.85;

    const voices = window.speechSynthesis.getVoices();
    const koVoice = voices.find(voice => voice.lang.includes('KO') || voice.lang.includes('ko'));
    if (koVoice) {
      utterance.voice = koVoice;
    }

    cardElement.style.transform = 'scale(0.98)';
    setTimeout(() => {
      cardElement.style.transform = '';
    }, 200);

    window.speechSynthesis.speak(utterance);
  } else {
    alert("현재 브라우저는 음성 합성 기능을 지원하지 않습니다. 발음 대상: " + text);
  }
}


// CURRENCY CONVERTER
function convertCurrency(source) {
  const usdInput = document.getElementById('usd-amount');
  const krwInput = document.getElementById('krw-amount');
  
  const rate = 1380.0;

  if (source === 'USD') {
    const usdVal = parseFloat(usdInput.value);
    if (!isNaN(usdVal) && usdVal >= 0) {
      krwInput.value = Math.round(usdVal * rate);
    } else {
      krwInput.value = '';
    }
  } else {
    const krwVal = parseFloat(krwInput.value);
    if (!isNaN(krwVal) && krwVal >= 0) {
      usdInput.value = (krwVal / rate).toFixed(2);
    } else {
      usdInput.value = '';
    }
  }
}
