const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('active'));
  });
}

const slides = document.querySelectorAll('.banner-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let sliderInterval;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  currentSlide = index;
}

function nextSlide() {
  if (!slides.length) return;
  showSlide((currentSlide + 1) % slides.length);
}

if (slides.length) {
  sliderInterval = setInterval(nextSlide, 4000);

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = Number(dot.dataset.slide);
      showSlide(index);
      clearInterval(sliderInterval);
      sliderInterval = setInterval(nextSlide, 4000);
    });
  });
}

const filterButtons = document.querySelectorAll('.filter-btn');
const reviewSearch = document.getElementById('reviewSearch');
const reviewResults = document.getElementById('reviewResults');
const reviewSections = document.querySelectorAll('.review-category-section');
const backToTop = document.getElementById('backToTop');

let activeFilter = 'ทั้งหมด';

function updateReviewFilters() {
  if (!reviewSections.length) return;

  const keyword = reviewSearch ? reviewSearch.value.trim().toLowerCase() : '';
  let visibleCount = 0;

  reviewSections.forEach((section) => {
    const category = section.dataset.category || '';
    const cards = section.querySelectorAll('.filter-item');
    let sectionVisibleCount = 0;

    cards.forEach((card) => {
      const searchText = card.dataset.search || card.innerText.toLowerCase();
      const matchesFilter = activeFilter === 'ทั้งหมด' || category === activeFilter;
      const matchesSearch = !keyword || searchText.includes(keyword);
      const showCard = matchesFilter && matchesSearch;

      card.classList.toggle('is-hidden', !showCard);
      if (showCard) {
        sectionVisibleCount += 1;
        visibleCount += 1;
      }
    });

    section.classList.toggle('is-hidden-section', sectionVisibleCount === 0);
  });

  if (reviewResults) {
    reviewResults.textContent = `กำลังแสดง ${visibleCount} ร้าน`;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter || 'ทั้งหมด';
    updateReviewFilters();
  });
});

if (reviewSearch) {
  reviewSearch.addEventListener('input', updateReviewFilters);
}

if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 350);
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

updateReviewFilters();

// reviews.html moved inline script
const restaurantData = [
      {
        category: "คาเฟ่บรรยากาศดี",
        title: "Factory Coffee",
        area: "พญาไท / ใกล้ Airport Rail Link ราชปรารภ",
        price: "100 - 250 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านกาแฟชื่อดังสาย specialty coffee เมนูซิกเนเจอร์สวยและถ่ายรูปขึ้นมาก",
        tags: ["คาเฟ่", "Specialty Coffee"],
        search: "Factory Coffee พญาไท specialty coffee ราชปรารภ"
      },
      {
        category: "คาเฟ่บรรยากาศดี",
        title: "NANA Coffee Roasters Ari",
        area: "อารีย์",
        price: "120 - 280 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
        description: "คาเฟ่ยอดนิยมในอารีย์ เด่นเรื่องเมล็ดกาแฟและบรรยากาศบ้านสวนถ่ายรูปสวย",
        tags: ["คาเฟ่", "อารีย์"],
        search: "NANA Coffee Roasters Ari Bangkok"
      },
      {
        category: "คาเฟ่บรรยากาศดี",
        title: "Pacamara Coffee Roasters",
        area: "ทองหล่อ",
        price: "90 - 240 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านกาแฟบรรยากาศดี เหมาะกับนั่งคุยงานหรือนั่งชิลช่วงบ่าย",
        tags: ["คาเฟ่", "ทองหล่อ"],
        search: "Pacamara Coffee Roasters Thonglor Bangkok"
      },
      {
        category: "คาเฟ่บรรยากาศดี",
        title: "Casa Lapin Speciality Coffee",
        area: "อารีย์ / พร้อมพงษ์",
        price: "90 - 220 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://assets.brandinside.asia/uploads/2018/08/%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AA%E0%B8%B2%E0%B8%82%E0%B8%B2-casa-lapin-%E0%B8%AA%E0%B8%B2%E0%B8%82%E0%B8%B2%E0%B9%80%E0%B8%8B%E0%B9%87%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%B1%E0%B8%A5%E0%B9%80%E0%B8%A7%E0%B8%B4%E0%B8%A5%E0%B9%8C%E0%B8%94-2-e1535109658507.jpg",
        description: "คาเฟ่สไตล์มินิมอล เหมาะกับสายทำงานและคนชอบมุมถ่ายรูปคลีน ๆ",
        tags: ["คาเฟ่", "มินิมอล"],
        search: "Casa Lapin Speciality Coffee Bangkok"
      },
      {
        category: "คาเฟ่บรรยากาศดี",
        title: "Sarnies Bangkok",
        area: "เจริญกรุง / บางรัก",
        price: "150 - 350 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80",
        description: "คาเฟ่ในตึกเก่าบรรยากาศเท่ มีทั้ง brunch กาแฟ และมุมถ่ายรูปสวย",
        tags: ["คาเฟ่", "Brunch"],
        search: "Sarnies Bangkok Charoen Krung"
      },

      {
        category: "อาหารไทย",
        title: "เจ๊ไฝ",
        area: "สำราญราษฎร์ / ประตูผี",
        price: "300 - 1500 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านอาหารไทย-ซีฟู้ดชื่อดังระดับมิชลิน เมนูเด่นคือไข่เจียวปูและผัดขี้เมาทะเล",
        tags: ["อาหารไทย", "มิชลิน"],
        search: "เจ๊ไฝ ประตูผี Bangkok"
      },
      {
        category: "อาหารไทย",
        title: "เฮียให้",
        area: "เอกมัย",
        price: "250 - 900 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านข้าวผัดปูและอาหารทะเลที่ดังมากในกรุงเทพ คนรักปูมักปักหมุดร้านนี้",
        tags: ["อาหารไทย", "ปู"],
        search: "Here Hai Ekkamai Bangkok"
      },
      {
        category: "อาหารไทย",
        title: "บ้านไอซ์",
        area: "ทองหล่อ / สยาม / หลายสาขา",
        price: "180 - 450 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=1000&q=80",
        description: "อาหารใต้รสจัดจ้าน เมนูแกงและคั่วกลิ้งเป็นตัวเลือกที่หลายคนชอบ",
        tags: ["อาหารไทย", "อาหารใต้"],
        search: "Baan Ice Bangkok"
      },
      {
        category: "อาหารไทย",
        title: "Kub Kao Kub Pla",
        area: "เซ็นทรัลเวิลด์ / เอ็มควอเทียร์ / หลายสาขา",
        price: "180 - 420 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=1000&q=80",
        description: "อาหารไทยรสกลางทานง่าย เหมาะกับครอบครัวและกลุ่มเพื่อน",
        tags: ["อาหารไทย", "ครอบครัว"],
        search: "Kub Kao Kub Pla Bangkok"
      },
      {
        category: "อาหารไทย",
        title: "Methavalai Sorndaeng",
        area: "ราชดำเนินกลาง",
        price: "250 - 700 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านอาหารไทยคลาสสิกบรรยากาศเก่าแก่ เหมาะสำหรับพาครอบครัวหรือรับแขก",
        tags: ["อาหารไทย", "คลาสสิก"],
        search: "Methavalai Sorndaeng Bangkok"
      },

      {
        category: "อาหารญี่ปุ่น",
        title: "Sushi Hiro",
        area: "อารีย์ / ราชพฤกษ์ / หลายสาขา",
        price: "350 - 1200 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านญี่ปุ่นยอดนิยมที่เด่นทั้งซูชิ ซาชิมิ และข้าวหน้าปลา",
        tags: ["อาหารญี่ปุ่น", "ซูชิ"],
        search: "Sushi Hiro Bangkok"
      },
      {
        category: "อาหารญี่ปุ่น",
        title: "Kouen Sushi Bar",
        area: "สยามสแควร์วัน / หลายสาขา",
        price: "499 - 1499 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1563612116625-3012372fccce?auto=format&fit=crop&w=1000&q=80",
        description: "บุฟเฟต์ญี่ปุ่นที่มีเมนูหลากหลาย เหมาะกับคนอยากกินครบทั้งซูชิและของย่าง",
        tags: ["อาหารญี่ปุ่น", "บุฟเฟต์"],
        search: "Kouen Sushi Bar Bangkok"
      },
      {
        category: "อาหารญี่ปุ่น",
        title: "Mensho Tokyo",
        area: "พร้อมพงษ์",
        price: "280 - 550 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1000&q=80",
        description: "ราเมงน้ำซุปเข้มข้นสายพรีเมียม เส้นและท็อปปิงจัดเต็ม",
        tags: ["อาหารญี่ปุ่น", "ราเมง"],
        search: "Mensho Tokyo Bangkok"
      },
      {
        category: "อาหารญี่ปุ่น",
        title: "Yuzu Ramen",
        area: "ทองหล่อ / สยาม",
        price: "220 - 420 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1000&q=80",
        description: "ราเมงสไตล์ยูสุหอมสดชื่น เหมาะกับคนชอบรสชาติไม่หนักเกินไป",
        tags: ["อาหารญี่ปุ่น", "ราเมง"],
        search: "Yuzu Ramen Bangkok"
      },
      {
        category: "อาหารญี่ปุ่น",
        title: "Oishi Grand",
        area: "สยามพารากอน / หลายสาขา",
        price: "899 - 1599 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านอาหารญี่ปุ่นบุฟเฟต์ระดับพรีเมียม เหมาะกับคนที่อยากกินหลากหลายเมนูในมื้อเดียว",
        tags: ["อาหารญี่ปุ่น", "พรีเมียม"],
        search: "Oishi Grand Bangkok"
      },

      {
        category: "ปิ้งย่างและชาบู",
        title: "Mo-Mo-Paradise",
        area: "เซ็นทรัลเวิลด์ / เทอร์มินอล21 / หลายสาขา",
        price: "599 - 899 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://cms.dmpcdn.com/ugcarticle/2025/09/07/ee4b7c40-8b59-11f0-82dc-873306cde60a_webp_original.webp",
        description: "ชาบูสไตล์ญี่ปุ่นยอดนิยม น้ำซุปดี เนื้อสไลซ์และผักคุณภาพสม่ำเสมอ",
        tags: ["ชาบู", "บุฟเฟต์"],
        search: "Mo-Mo-Paradise Bangkok"
      },
      {
        category: "ปิ้งย่างและชาบู",
        title: "NICE TWO Meat U",
        area: "สยามสแควร์ซอย 3",
        price: "350 - 800 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80",
        description: "ปิ้งย่างเกาหลีร้านดังใจกลางสยาม เครื่องเคียงแน่นและบรรยากาศคึกคัก",
        tags: ["ปิ้งย่าง", "เกาหลี"],
        search: "NICE TWO Meat U Siam Square Bangkok"
      },
      {
        category: "ปิ้งย่างและชาบู",
        title: "You & I Premium Suki Buffet",
        area: "เซ็นทรัลเวิลด์ / เมกาบางนา / หลายสาขา",
        price: "498 - 898 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
        description: "สุกี้บุฟเฟต์ที่เด่นเรื่องน้ำซุปหลายแบบและวัตถุดิบพรีเมียม",
        tags: ["ชาบู", "บุฟเฟต์"],
        search: "You and I Premium Suki Buffet Bangkok"
      },
      {
        category: "ปิ้งย่างและชาบู",
        title: "Shabushi",
        area: "สยาม / เซ็นทรัล / หลายสาขา",
        price: "399 - 499 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1000&q=80",
        description: "ตัวเลือกชาบูราคาจับต้องง่าย หาร้านสะดวก เหมาะกับมื้อสบาย ๆ",
        tags: ["ชาบู", "คุ้มค่า"],
        search: "Shabushi Bangkok"
      },
      {
        category: "ปิ้งย่างและชาบู",
        title: "PengYou Cuisine & Specialty Barbeque",
        area: "ห้วยขวาง",
        price: "399 - 899 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://img.wongnai.com/p/1920x0/2022/12/16/65dfca002c3d499e935422485bae3155.jpg",
        description: "ร้านบาร์บีคิวสไตล์จีนยอดฮิตในย่านห้วยขวาง เหมาะกับสายปิ้งย่างจริงจัง",
        tags: ["ปิ้งย่าง", "ห้วยขวาง"],
        search: "PengYou Cuisine and Specialty Barbeque Huai Khwang Bangkok"
      },

      {
        category: "ของหวานและเบเกอรี",
        title: "After You Dessert Cafe",
        area: "สยามพารากอน / One Bangkok / หลายสาขา",
        price: "120 - 280 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านของหวานขวัญใจหลายคน เมนูดังอย่างชิบูย่าโทสต์และคากิโกริยังฮิตเสมอ",
        tags: ["ของหวาน", "คาเฟ่"],
        search: "After You Dessert Cafe Bangkok"
      },
      {
        category: "ของหวานและเบเกอรี",
        title: "Mont Nom Sod",
        area: "ดินแดง / เสาชิงช้า / หลายสาขา",
        price: "50 - 150 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านขนมปังนึ่งและนมสดในตำนาน กินง่าย ราคาไม่แรง เหมาะกับทุกวัย",
        tags: ["ของหวาน", "ขนมปัง"],
        search: "Mont Nom Sod Bangkok"
      },
      {
        category: "ของหวานและเบเกอรี",
        title: "Pang Cha",
        area: "ไอคอนสยาม / เอ็มควอเทียร์ / หลายสาขา",
        price: "150 - 350 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านขนมหวานไทยสไตล์โมเดิร์น เด่นเรื่องชาชักและเมนูน้ำแข็งไสชาไทย",
        tags: ["ของหวาน", "ชาไทย"],
        search: "Pang Cha Bangkok"
      },
      {
        category: "ของหวานและเบเกอรี",
        title: "Paris Mikki",
        area: "อโศก",
        price: "150 - 320 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านขนมหวานสไตล์ฝรั่งเศสที่ขึ้นชื่อเรื่องเค้กและมูสเนื้อละเอียด",
        tags: ["เบเกอรี", "เค้ก"],
        search: "Paris Mikki Bangkok"
      },
      {
        category: "ของหวานและเบเกอรี",
        title: "Kor Panich",
        area: "ใกล้เสาชิงช้า / แพร่งภูธร",
        price: "50 - 120 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านข้าวเหนียวมะม่วงเจ้าดังเก่าแก่ เหมาะกับสายของหวานไทยแท้",
        tags: ["ของหวาน", "ไทย"],
        search: "Kor Panich Bangkok"
      },

      {
        category: "ร้านราคาประหยัด",
        title: "Polo Fried Chicken",
        area: "สวนลุมพินี / วิทยุ",
        price: "70 - 180 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านไก่ทอดและส้มตำราคาคุ้ม กินง่าย อิ่มไว เป็นที่รู้จักมานาน",
        tags: ["ราคาประหยัด", "อาหารไทย"],
        search: "Polo Fried Chicken Bangkok"
      },
      {
        category: "ร้านราคาประหยัด",
        title: "ก๋วยจั๊บนายเอ็ก",
        area: "เยาวราช",
        price: "60 - 120 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1000&q=80",
        description: "ก๋วยจั๊บน้ำใสเจ้าดังในเยาวราช เส้นหนึบ หมูกรอบเด่น ราคาไม่แรง",
        tags: ["ราคาประหยัด", "เส้น"],
        search: "ก๋วยจั๊บนายเอ็ก เยาวราช Bangkok"
      },
      {
        category: "ร้านราคาประหยัด",
        title: "โจ๊กปรินซ์",
        area: "บางรัก",
        price: "50 - 100 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1512058454905-6b841e7ad132?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านโจ๊กเก่าแก่ในบางรัก เด่นเรื่องกลิ่นหอมควันอ่อน ๆ และเนื้อโจ๊กเนียน",
        tags: ["ราคาประหยัด", "อาหารเช้า"],
        search: "Jok Prince Bang Rak Bangkok"
      },
      {
        category: "ร้านราคาประหยัด",
        title: "ราดหน้ายอดผักเอ็มไพร์",
        area: "สาทร",
        price: "60 - 120 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านราดหน้าและผัดซีอิ๊วในตึกเอ็มไพร์ที่คนทำงานย่านสาทรรู้จักดี",
        tags: ["ราคาประหยัด", "อาหารจานเดียว"],
        search: "ราดหน้ายอดผักเอ็มไพร์ Bangkok"
      },
      {
        category: "ร้านราคาประหยัด",
        title: "สอาดโภชนา",
        area: "พระนคร / ใกล้สนามหลวง",
        price: "60 - 140 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1503764654157-72d979d9af2f?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านข้าวต้มและกับข้าวเก่าแก่ ราคาเป็นมิตร เหมาะกับมื้อเย็นง่าย ๆ",
        tags: ["ราคาประหยัด", "ข้าวต้ม"],
        search: "Soadsri or Saad Pochana Bangkok"
      },

      {
        category: "อาหารจีน",
        title: "Hua Seng Hong",
        area: "เยาวราช / หลายสาขา",
        price: "180 - 600 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านจีน-ซีฟู้ดชื่อดังในเยาวราช เมนูติ่มซำและอาหารโต๊ะจีนค่อนข้างครบ",
        tags: ["อาหารจีน", "เยาวราช"],
        search: "Hua Seng Hong Yaowarat Bangkok"
      },
      {
        category: "อาหารจีน",
        title: "Tasty Congee & Noodle Wantun Shop",
        area: "เยาวราช",
        price: "80 - 180 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=1000&q=80",
        description: "โจ๊ก บะหมี่ และเกี๊ยวสไตล์ฮ่องกง ร้านดังที่เหมาะกับมื้อเบา ๆ แต่รสชาติดี",
        tags: ["อาหารจีน", "บะหมี่"],
        search: "Tasty Congee and Noodle Wantun Shop Bangkok"
      },
      {
        category: "อาหารจีน",
        title: "Fei Ya",
        area: "Renaissance Bangkok Ratchaprasong",
        price: "600 - 2000 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
        description: "อาหารจีนสไตล์กวางตุ้งในโรงแรมชื่อดัง เหมาะกับมื้อพิเศษและติ่มซำ",
        tags: ["อาหารจีน", "ติ่มซำ"],
        search: "Fei Ya Renaissance Bangkok"
      },
      {
        category: "อาหารจีน",
        title: "Hong Bao",
        area: "สาทร / เซ็นทรัลเอ็มบาสซี / หลายสาขา",
        price: "250 - 900 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านอาหารจีนร่วมสมัยที่ขึ้นชื่อเรื่องติ่มซำและเป็ดย่าง",
        tags: ["อาหารจีน", "ติ่มซำ"],
        search: "Hong Bao Bangkok"
      },
      {
        category: "อาหารจีน",
        title: "Chef Man",
        area: "เยาวราช / Eastin Grand Phayathai",
        price: "300 - 1200 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1000&q=80",
        description: "อาหารจีนกวางตุ้งที่หลายคนชอบสั่งติ่มซำและเป็ดย่าง",
        tags: ["อาหารจีน", "กวางตุ้ง"],
        search: "Chef Man Bangkok"
      },

      {
        category: "อาหารอิตาลี",
        title: "Peppina",
        area: "สุขุมวิท / เซ็นทรัลเวิลด์ / หลายสาขา",
        price: "250 - 800 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านพิซซ่าเตาถ่านชื่อดังที่หลายคนเลือกเมื่ออยากกินพิซซ่าสไตล์นาโปลี",
        tags: ["อาหารอิตาลี", "พิซซ่า"],
        search: "Peppina Bangkok"
      },
      {
        category: "อาหารอิตาลี",
        title: "Appia",
        area: "สุขุมวิท 31",
        price: "400 - 1200 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1000&q=80",
        description: "อิตาเลียนสไตล์โรมันบรรยากาศอบอุ่น เหมาะกับดินเนอร์และมื้อพิเศษ",
        tags: ["อาหารอิตาลี", "ดินเนอร์"],
        search: "Appia Bangkok"
      },
      {
        category: "อาหารอิตาลี",
        title: "Il Bolognese",
        area: "สาทร",
        price: "350 - 1000 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านอิตาเลียนคลาสสิกที่ขึ้นชื่อเรื่องพาสต้าและพิซซ่าแบบต้นตำรับ",
        tags: ["อาหารอิตาลี", "พาสต้า"],
        search: "Il Bolognese Bangkok"
      },
      {
        category: "อาหารอิตาลี",
        title: "Giglio Trattoria Fiorentina",
        area: "สาทร",
        price: "350 - 1200 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านอิตาเลียนสไตล์ทัสคันในบรรยากาศทรัตโทเรีย เหมาะกับสายเส้นและสเต๊ก",
        tags: ["อาหารอิตาลี", "ทัสคัน"],
        search: "Giglio Trattoria Fiorentina Bangkok"
      },
      {
        category: "อาหารอิตาลี",
        title: "Via Emilia",
        area: "สาทร 10",
        price: "300 - 900 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านพาสต้าและอาหารอิตาเลียนบรรยากาศสบาย เหมาะกับมื้อกลางวันและเย็น",
        tags: ["อาหารอิตาลี", "ทรัตโทเรีย"],
        search: "Via Emilia Bangkok"
      },

      {
        category: "อาหารเกาหลี",
        title: "Saemaeul Sikdang",
        area: "สุขุมวิท / โคเรียนทาวน์",
        price: "250 - 700 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านปิ้งย่างเกาหลีชื่อดังที่เด่นทั้งหมูย่างและซุปกิมจิ",
        tags: ["อาหารเกาหลี", "ปิ้งย่าง"],
        search: "Saemaeul Sikdang Bangkok"
      },
      {
        category: "อาหารเกาหลี",
        title: "ทงคึนกุย Tongkeun Gui",
        area: "สุขุมวิท 12 / โคเรียนทาวน์",
        price: "300 - 850 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านหมูย่างเกาหลีที่สาย Korean Town มักแนะนำต่อกันอยู่เสมอ",
        tags: ["อาหารเกาหลี", "โคเรียนทาวน์"],
        search: "Tongkeun Gui Bangkok"
      },
      {
        category: "อาหารเกาหลี",
        title: "Myeongryun Jinsa Galbi",
        area: "ห้วยขวาง / หลายสาขา",
        price: "399 - 599 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=1000&q=80",
        description: "บุฟเฟต์ปิ้งย่างเกาหลีที่เหมาะกับสายกินจุและชอบเครื่องเคียงเยอะ ๆ",
        tags: ["อาหารเกาหลี", "บุฟเฟต์"],
        search: "Myeongryun Jinsa Galbi Bangkok"
      },
      {
        category: "อาหารเกาหลี",
        title: "Doorae Korean Restaurant",
        area: "สุขุมวิท / พระโขนง",
        price: "250 - 700 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านอาหารเกาหลีที่มีทั้งเมนูปิ้งย่าง ซุป และข้าวยำให้เลือกครบ",
        tags: ["อาหารเกาหลี", "ปิ้งย่าง"],
        search: "Doorae Korean Restaurant Bangkok"
      },
      {
        category: "อาหารเกาหลี",
        title: "Banjoo BBQ",
        area: "สุขุมวิท / อโศก",
        price: "300 - 900 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=1000&q=80",
        description: "ปิ้งย่างเกาหลีอีกร้านที่เหมาะกับการนัดเพื่อนมาปิ้งย่างแบบจริงจัง",
        tags: ["อาหารเกาหลี", "บาร์บีคิว"],
        search: "Banjoo BBQ Bangkok"
      },

      {
        category: "อาหารทะเล",
        title: "Somboon Seafood",
        area: "สุรวงศ์ / บรรทัดทอง / หลายสาขา",
        price: "300 - 1000 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านซีฟู้ดชื่อดังที่หลายคนนึกถึงทันทีเมื่อพูดถึงปูผัดผงกะหรี่",
        tags: ["อาหารทะเล", "ปูผัดผงกะหรี่"],
        search: "Somboon Seafood Bangkok"
      },
      {
        category: "อาหารทะเล",
        title: "Laem Charoen Seafood",
        area: "สยาม / เซ็นทรัล / หลายสาขา",
        price: "250 - 900 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=80",
        description: "ซีฟู้ดที่เข้าถึงง่ายในหลายห้าง เมนูปลากะพงทอดน้ำปลาค่อนข้างดัง",
        tags: ["อาหารทะเล", "ครอบครัว"],
        search: "Laem Charoen Seafood Bangkok"
      },
      {
        category: "อาหารทะเล",
        title: "อบอร่อย",
        area: "ทาวน์อินทาวน์ / รัชดา / หลายสาขา",
        price: "220 - 700 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านซีฟู้ดสำหรับนั่งกินกับเพื่อนและครอบครัว เมนูอบและยำจัดจ้าน",
        tags: ["อาหารทะเล", "สังสรรค์"],
        search: "Ob Aroi Bangkok"
      },
      {
        category: "อาหารทะเล",
        title: "T&K Seafood",
        area: "เยาวราช",
        price: "180 - 650 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=1000&q=80",
        description: "ร้านซีฟู้ดสตรีทฟู้ดสีเขียวในเยาวราชที่นักท่องเที่ยวและคนไทยคุ้นตา",
        tags: ["อาหารทะเล", "เยาวราช"],
        search: "T&K Seafood Yaowarat Bangkok"
      },
      {
        category: "อาหารทะเล",
        title: "Kodtalay Seafood Buffet",
        area: "หลายสาขาในกรุงเทพ",
        price: "399 - 799 บาท",
        rating: "Google Maps: เช็กรีวิวล่าสุด",
        image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=1000&q=80",
        description: "บุฟเฟต์ทะเลสำหรับคนอยากกินกุ้ง หอย ปู แบบจัดเต็มในงบกลาง ๆ",
        tags: ["อาหารทะเล", "บุฟเฟต์"],
        search: "Kodtalay Seafood Buffet Bangkok"
      }
    ];

    const categoryDescriptions = {
      "คาเฟ่บรรยากาศดี": "รวมร้านกาแฟและคาเฟ่น่านั่งในกรุงเทพ เหมาะกับถ่ายรูป นั่งทำงาน และนัดเพื่อน",
      "อาหารไทย": "ร้านอาหารไทยจริงในกรุงเทพ ตั้งแต่ร้านดังระดับมิชลินไปจนถึงร้านกินง่ายรสจัดจ้าน",
      "อาหารญี่ปุ่น": "รวมร้านซูชิ ราเมง และบุฟเฟต์ญี่ปุ่นที่คนกรุงเทพนิยมไปซ้ำ",
      "ปิ้งย่างและชาบู": "สายสังสรรค์ต้องถูกใจ มีทั้งชาบู ปิ้งย่างเกาหลี และร้านบุฟเฟต์ยอดนิยม",
      "ของหวานและเบเกอรี": "เติมความหวานกับร้านขนม เบเกอรี และของหวานชื่อดังในกรุงเทพ",
      "ร้านราคาประหยัด": "ร้านงบไม่แรง แต่กินอร่อยและหาได้จริงในกรุงเทพ",
      "อาหารจีน": "รวมร้านจีนและติ่มซำที่คนชอบเยาวราชหรืออาหารจีนสไตล์โรงแรมไม่ควรพลาด",
      "อาหารอิตาลี": "พิซซ่า พาสต้า และอิตาเลียนดินเนอร์สำหรับสายกินเส้นและชีส",
      "อาหารเกาหลี": "เอาใจสาย Korean Town และคนชอบปิ้งย่างเกาหลีในกรุงเทพ",
      "อาหารทะเล": "รวมร้านซีฟู้ดดังทั้งแบบครอบครัว สตรีทฟู้ด และบุฟเฟต์"
    };

    const categoryOrder = [
      "คาเฟ่บรรยากาศดี",
      "อาหารไทย",
      "อาหารญี่ปุ่น",
      "ปิ้งย่างและชาบู",
      "ของหวานและเบเกอรี",
      "ร้านราคาประหยัด",
      "อาหารจีน",
      "อาหารอิตาลี",
      "อาหารเกาหลี",
      "อาหารทะเล"
    ];

    const reviewsContainer = document.getElementById("reviewsContainer");

    function buildGoogleMapsLink(query) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    }

    function createCardHTML(item) {
      const mapUrl = buildGoogleMapsLink(item.search);
      const tagText = item.tags.join(" / ");
      const searchText = `${item.title} ${item.area} ${item.description} ${item.tags.join(" ")} ${item.search}`.toLowerCase();

      return `
        <article class="review-card filter-item" data-search="${searchText}">
          <img src="${item.image}" alt="${item.title}" />
          <div class="review-content">
            <span class="tag">${tagText}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="review-meta">
              <p><strong>ย่าน:</strong> ${item.area}</p>
              <p><strong>ราคา:</strong> ${item.price}</p>
            </div>
            <div class="rating">${item.rating}<small>กดปุ่มด้านล่างเพื่อดูคะแนนและรีวิวล่าสุดใน Google Maps</small></div>
            <div class="review-actions">
              <a class="map-btn" href="${mapUrl}" target="_blank" rel="noopener">
                <i class="fa-solid fa-map-location-dot"></i>
                ดูรีวิวใน Google Maps
              </a>
            </div>
          </div>
        </article>
      `;
    }

    function renderReviews() {
      reviewsContainer.innerHTML = categoryOrder.map((category) => {
        const items = restaurantData.filter((item) => item.category === category);
        return `
          <section class="review-category-section" data-category="${category}">
            <h2 class="food-category-title">${category}</h2>
            <p class="section-subtitle">${categoryDescriptions[category] || ""}</p>
            <div class="review-grid">
              ${items.map(createCardHTML).join("")}
            </div>
          </section>
        `;
      }).join("");
    }

    renderReviews();
