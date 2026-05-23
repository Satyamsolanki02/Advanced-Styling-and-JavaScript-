// ======================= 1) CAROUSEL MODULE =======================
const carouselImagesList = [
  "https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/169647/pexels-photo-169647.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/302804/pexels-photo-302804.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/532514/pexels-photo-532514.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=600"
];

let carouselIndex = 0;
const track = document.getElementById('carouselTrack');
const dotsContainer = document.getElementById('carouselDots');
const prevCarousel = document.getElementById('carouselPrev');
const nextCarousel = document.getElementById('carouselNext');

function initCarousel() {
  track.innerHTML = '';
  carouselImagesList.forEach((src, idx) => {
    const slideDiv = document.createElement('div');
    slideDiv.classList.add('carousel-slide');
    const img = document.createElement('img');
    img.src = src;
    img.alt = `view ${idx + 1}`;
    img.loading = 'lazy';
    slideDiv.appendChild(img);
    track.appendChild(slideDiv);
  });
  updateCarouselTransform();
  generateDots();
}

function updateCarouselTransform() {
  track.style.transform = `translateX(-${carouselIndex * 100}%)`;
}

function generateDots() {
  dotsContainer.innerHTML = '';
  for (let i = 0; i < carouselImagesList.length; i++) {
    const dot = document.createElement('div');
    dot.classList.add('nav-dot');
    if (i === carouselIndex) dot.classList.add('active-dot');
    dot.addEventListener('click', () => {
      carouselIndex = i;
      updateCarouselTransform();
      updateDotsActive();
    });
    dotsContainer.appendChild(dot);
  }
}

function updateDotsActive() {
  const dots = document.querySelectorAll('.nav-dot');
  dots.forEach((dot, idx) => {
    if (idx === carouselIndex) dot.classList.add('active-dot');
    else dot.classList.remove('active-dot');
  });
}

function nextSlide() {
  carouselIndex = (carouselIndex + 1) % carouselImagesList.length;
  updateCarouselTransform();
  updateDotsActive();
}

function prevSlide() {
  carouselIndex = (carouselIndex - 1 + carouselImagesList.length) % carouselImagesList.length;
  updateCarouselTransform();
  updateDotsActive();
}

nextCarousel.addEventListener('click', nextSlide);
prevCarousel.addEventListener('click', prevSlide);
window.addEventListener('resize', () => updateCarouselTransform());

// ======================= 2) QUIZ ENGINE (multiple questions) =======================
const quizData = [
  { question: "Which CSS feature allows a website to adapt to different screen sizes?", options: ["Media Queries", "Flexbox only", "CSS Grid", "Animations"], correct: 0 },
  { question: "What does the JavaScript 'fetch()' method return?", options: ["String", "Promise", "Array", "Object"], correct: 1 },
  { question: "Which method is used to add an element at the end of an array?", options: ["push()", "pop()", "unshift()", "shift()"], correct: 0 },
  { question: "What does API stand for in web development?", options: ["Application Programming Interface", "Applied Programming Internet", "Advanced Protocol Integration", "Async Page Interaction"], correct: 0 }
];

let currentQIndex = 0;
let userSelections = new Array(quizData.length).fill(null);
let quizLocked = false;

const quizQuestionEl = document.getElementById('quizQuestion');
const quizOptionsContainer = document.getElementById('quizOptionsList');
const quizFeedbackSpan = document.getElementById('quizFeedbackMsg');
const quizNextButton = document.getElementById('quizNextBtn');
const quizScoreSpan = document.getElementById('quizScore');

function computeQuizScore() {
  let total = 0;
  for (let i = 0; i < quizData.length; i++) {
    if (userSelections[i] !== null && userSelections[i] === quizData[i].correct) total++;
  }
  return total;
}

function updateQuizScoreUI() {
  const scoreNow = computeQuizScore();
  quizScoreSpan.innerText = `Score: ${scoreNow} / ${quizData.length}`;
}

function renderCurrentQuestion() {
  if (currentQIndex >= quizData.length) {
    const finalScore = computeQuizScore();
    quizQuestionEl.innerText = "🏆 Quiz Completed! 🏆";
    quizOptionsContainer.innerHTML = `<div style="background:#eef2fa; padding:1rem; border-radius:1.5rem; text-align:center;">🎉 You scored ${finalScore} / ${quizData.length}. 🎉<br>Refresh page to retry.</div>`;
    quizFeedbackSpan.innerText = "Amazing! You mastered the advanced concepts.";
    quizNextButton.disabled = true;
    quizNextButton.style.opacity = "0.6";
    quizNextButton.style.cursor = "default";
    updateQuizScoreUI();
    return;
  }

  const q = quizData[currentQIndex];
  quizQuestionEl.innerText = `${currentQIndex + 1}. ${q.question}`;
  quizOptionsContainer.innerHTML = '';
  
  q.options.forEach((opt, idx) => {
    const optDiv = document.createElement('div');
    optDiv.classList.add('quiz-option-item');
    const iconSpan = document.createElement('i');
    iconSpan.className = userSelections[currentQIndex] === idx ? "fas fa-check-circle" : "far fa-circle";
    const textSpan = document.createElement('span');
    textSpan.innerText = opt;
    optDiv.appendChild(iconSpan);
    optDiv.appendChild(textSpan);
    
    if (userSelections[currentQIndex] === idx) optDiv.classList.add('selected-opt');
    
    optDiv.addEventListener('click', () => {
      if (quizLocked) {
        quizFeedbackSpan.innerHTML = "⏳ Click 'Next Question' to continue!";
        return;
      }
      
      userSelections[currentQIndex] = idx;
      const allOptions = document.querySelectorAll('#quizOptionsList .quiz-option-item');
      allOptions.forEach((optEl, i) => {
        const icon = optEl.querySelector('i');
        if (i === idx) {
          optEl.classList.add('selected-opt');
          icon.className = "fas fa-check-circle";
        } else {
          optEl.classList.remove('selected-opt');
          icon.className = "far fa-circle";
        }
      });
      
      const isAnswerCorrect = (idx === q.correct);
      if (isAnswerCorrect) {
        quizFeedbackSpan.innerHTML = `<i class="fas fa-smile-wink"></i> ✅ Correct! Well done.`;
      } else {
        const correctAnsText = q.options[q.correct];
        quizFeedbackSpan.innerHTML = `<i class="fas fa-lightbulb"></i> ❌ Oops! Correct: "${correctAnsText}". Keep learning!`;
      }
      quizLocked = true;
      updateQuizScoreUI();
    });
    quizOptionsContainer.appendChild(optDiv);
  });
  
  if (userSelections[currentQIndex] !== null) {
    quizLocked = true;
  } else {
    quizLocked = false;
    quizFeedbackSpan.innerHTML = "🤔 Tap any option to answer.";
  }
  updateQuizScoreUI();
}

function nextQuizStep() {
  if (currentQIndex < quizData.length) {
    if (userSelections[currentQIndex] === null) {
      quizFeedbackSpan.innerHTML = "⚠️ Please select an answer before moving forward!";
      return;
    }
    currentQIndex++;
    quizLocked = false;
    renderCurrentQuestion();
  } else {
    renderCurrentQuestion();
  }
}

quizNextButton.addEventListener('click', nextQuizStep);

// ======================= 3) WEATHER API (Open-Meteo - free, no key) =======================
const cityInputField = document.getElementById('weatherCity');
const fetchWeatherBtn = document.getElementById('fetchWeatherBtn');
const weatherPanel = document.getElementById('weatherInfoPanel');
const weatherErrorSpan = document.getElementById('weatherErrorMsg');

async function getWeatherForCity(cityName) {
  if (!cityName.trim()) {
    weatherErrorSpan.innerText = "Please enter a valid city name.";
    return;
  }
  
  weatherErrorSpan.innerText = "";
  weatherPanel.innerHTML = `<div style="display:flex; justify-content:center; gap:6px;"><div class="loading-spinner"></div> Fetching weather for ${cityName}...</div>`;
  
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
    const geoResp = await fetch(geoUrl);
    const geoData = await geoResp.json();
    
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City "${cityName}" not found. Try a different name.`);
    }
    
    const { latitude, longitude, name, country } = geoData.results[0];
    const weatherApiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`;
    const weatherResp = await fetch(weatherApiUrl);
    const weatherData = await weatherResp.json();
    
    if (!weatherData.current_weather) throw new Error("Weather data not available");
    
    const current = weatherData.current_weather;
    const temperature = current.temperature;
    const windSpeed = current.windspeed;
    const weatherCode = current.weathercode;
    
    let conditionText = "Clear";
    let iconClass = "fa-sun";
    
    if (weatherCode === 0) { conditionText = "Clear sky"; iconClass = "fa-sun"; }
    else if (weatherCode === 1 || weatherCode === 2) { conditionText = "Partly cloudy"; iconClass = "fa-cloud-sun"; }
    else if (weatherCode === 3) { conditionText = "Overcast"; iconClass = "fa-cloud"; }
    else if (weatherCode >= 45 && weatherCode <= 48) { conditionText = "Foggy"; iconClass = "fa-smog"; }
    else if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 99)) { conditionText = "Rain / Showers"; iconClass = "fa-cloud-rain"; }
    else if (weatherCode >= 71 && weatherCode <= 77) { conditionText = "Snow"; iconClass = "fa-snowflake"; }
    else { conditionText = "Variable"; iconClass = "fa-cloud-sun"; }
    
    weatherPanel.innerHTML = `
      <div class="weather-icon-big"><i class="fas ${iconClass}"></i></div>
      <div class="weather-temp">${temperature.toFixed(1)} °C</div>
      <div class="weather-desc">${conditionText}</div>
      <div class="weather-extra">
        <span><i class="fas fa-wind"></i> ${windSpeed} km/h</span>
        <span><i class="fas fa-map-marker-alt"></i> ${name}, ${country}</span>
      </div>
      <small style="display:block; margin-top:8px;"><i class="fas fa-database"></i> data via Open-Meteo</small>
    `;
    weatherErrorSpan.innerText = "";
  } catch (err) {
    console.error(err);
    weatherPanel.innerHTML = `<i class="fas fa-cloud-moon weather-icon-big"></i><div class="weather-temp">--</div><div>weather unavailable</div><div class="weather-extra">⚠️ ${err.message}</div>`;
    weatherErrorSpan.innerText = err.message || "Failed to fetch weather. Check connection.";
  }
}

function initWeatherDefault() {
  getWeatherForCity(cityInputField.value.trim() || "Paris");
}

fetchWeatherBtn.addEventListener('click', () => getWeatherForCity(cityInputField.value.trim()));
cityInputField.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') getWeatherForCity(cityInputField.value.trim());
});

// ========== INITIALIZE EVERYTHING ==========
initCarousel();
renderCurrentQuestion();
initWeatherDefault();