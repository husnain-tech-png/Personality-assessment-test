import { questions, dimensions, shuffleQuestions, generateSeed } from './data.js';
import { calculateAllScores } from './scoring.js';
import { getAllInterpretations } from './interpretation.js';
import { generateProfile, generateRecommendations } from './profile.js';
import { saveProgress, loadProgress, clearProgress, saveResults, loadResults, clearResults } from './storage.js';
import { showModal, hideModal, showToast, scrollToTop, initThemeToggle, initNavigation } from './ui.js';
import { renderBarChart, renderRadarChart, renderScoreCards } from './charts.js';
import { generatePDF } from './pdf.js';

const state = {
  currentPage: 'home',
  currentQuestionIndex: 0,
  answers: {},
  shuffleSeed: null,
  shuffledQuestions: [],
  scores: null,
  interpretations: null,
  profile: null,
  recommendations: null,
  isAssessmentInProgress: false
};

function handleRoute() {
  let hash = window.location.hash.replace('#', '') || 'home';
  
  if (hash === 'assessment' && !state.isAssessmentInProgress) {
    window.location.hash = '#home';
    return;
  }
  
  if (hash === 'results' && !state.scores && !loadResults()) {
    window.location.hash = '#home';
    return;
  }
  
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  const targetPage = document.getElementById(`page-${hash}`);
  if (targetPage) {
    targetPage.classList.add('active');
  } else {
    document.getElementById('page-home').classList.add('active');
    hash = 'home';
  }
  
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${hash}`) {
      link.classList.add('active');
    }
  });
  
  scrollToTop();
  state.currentPage = hash;
  
  if (hash === 'results') {
    renderResults();
  }
  
  const siteHeader = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  if (siteHeader && siteHeader.classList.contains('nav-open')) {
    siteHeader.classList.remove('nav-open');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  }
}

function startAssessment() {
  const saved = loadProgress();
  if (saved) {
    showModal({
      title: 'Resume Assessment',
      body: 'You have an assessment in progress. Would you like to resume where you left off or start fresh?',
      confirmText: 'Resume',
      cancelText: 'Start Fresh',
      onConfirm: () => {
        state.answers = saved.answers || {};
        state.currentQuestionIndex = saved.currentIndex || 0;
        state.shuffleSeed = saved.shuffleSeed || generateSeed();
        state.shuffledQuestions = shuffleQuestions([...questions], state.shuffleSeed);
        state.isAssessmentInProgress = true;
        window.location.hash = '#assessment';
        renderQuestion();
      },
      onCancel: () => {
        initNewAssessment();
      }
    });
  } else {
    initNewAssessment();
  }
}

function initNewAssessment() {
  state.shuffleSeed = generateSeed();
  state.shuffledQuestions = shuffleQuestions([...questions], state.shuffleSeed);
  state.answers = {};
  state.currentQuestionIndex = 0;
  state.isAssessmentInProgress = true;
  window.location.hash = '#assessment';
  renderQuestion();
}

function renderQuestion(direction = 'forward') {
  const q = state.shuffledQuestions[state.currentQuestionIndex];
  const total = state.shuffledQuestions.length;
  const index = state.currentQuestionIndex;
  
  const qNum = document.getElementById('question-number');
  const qText = document.getElementById('question-text');
  const progBar = document.getElementById('assessment-progress-bar');
  const progText = document.getElementById('assessment-progress-text');
  const progPercent = document.getElementById('assessment-percentage');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const valMsg = document.getElementById('validation-message');
  
  if (qNum) qNum.textContent = `Question ${index + 1}`;
  if (qText) qText.textContent = q.text;
  if (progBar) {
    progBar.style.width = `${(index / total) * 100}%`;
    progBar.setAttribute('aria-valuenow', index);
    progBar.setAttribute('aria-valuemax', total);
  }
  if (progText) progText.textContent = `Question ${index + 1} of ${total}`;
  if (progPercent) progPercent.textContent = `${Math.round((index / total) * 100)}% complete`;
  
  if (btnPrev) btnPrev.disabled = index === 0;
  if (btnNext) btnNext.textContent = index === total - 1 ? 'Complete Assessment' : 'Next';
  
  document.querySelectorAll('#likert-scale .likert-option').forEach(opt => {
    opt.classList.remove('selected');
    const radio = opt.querySelector('input[type="radio"]');
    if (radio) {
      radio.checked = false;
      if (state.answers[q.id] && radio.value == state.answers[q.id]) {
        opt.classList.add('selected');
        radio.checked = true;
      }
    }
  });
  
  if (valMsg) valMsg.style.display = 'none';
  
  const card = document.querySelector('.question-card');
  if (card) {
    card.classList.remove('question-enter', 'question-exit', 'question-enter-reverse', 'question-exit-reverse');
    void card.offsetWidth;
    card.classList.add(direction === 'forward' ? 'question-enter' : 'question-enter-reverse');
  }
}

function handleLikertClick(e) {
  const opt = e.target.closest('.likert-option');
  if (!opt) return;
  
  document.querySelectorAll('#likert-scale .likert-option').forEach(o => o.classList.remove('selected'));
  opt.classList.add('selected');
  const radio = opt.querySelector('input[type="radio"]');
  if (radio) {
    radio.checked = true;
    const q = state.shuffledQuestions[state.currentQuestionIndex];
    state.answers[q.id] = parseInt(radio.value, 10);
    saveProgress({
      answers: state.answers,
      currentIndex: state.currentQuestionIndex,
      shuffleSeed: state.shuffleSeed,
      timestamp: Date.now()
    });
    const valMsg = document.getElementById('validation-message');
    if (valMsg) valMsg.style.display = 'none';
  }
}

function handleNext() {
  const q = state.shuffledQuestions[state.currentQuestionIndex];
  if (!state.answers[q.id]) {
    const valMsg = document.getElementById('validation-message');
    if (valMsg) valMsg.style.display = 'block';
    return;
  }
  
  if (state.currentQuestionIndex === state.shuffledQuestions.length - 1) {
    completeAssessment();
  } else {
    state.currentQuestionIndex++;
    saveProgress({
      answers: state.answers,
      currentIndex: state.currentQuestionIndex,
      shuffleSeed: state.shuffleSeed,
      timestamp: Date.now()
    });
    renderQuestion('forward');
  }
}

function handlePrev() {
  if (state.currentQuestionIndex > 0) {
    state.currentQuestionIndex--;
    renderQuestion('reverse');
  }
}

function completeAssessment() {
  state.scores = calculateAllScores(state.answers, questions);
  state.interpretations = getAllInterpretations(state.scores);
  state.profile = generateProfile(state.scores);
  state.recommendations = generateRecommendations(state.scores);
  
  saveResults({
    scores: state.scores,
    timestamp: Date.now()
  });
  
  clearProgress();
  state.isAssessmentInProgress = false;
  window.location.hash = '#results';
}

function renderResults() {
  if (!state.scores) {
    const saved = loadResults();
    if (saved) {
      state.scores = saved.scores;
      state.interpretations = getAllInterpretations(state.scores);
      state.profile = generateProfile(state.scores);
      state.recommendations = generateRecommendations(state.scores);
    } else {
      window.location.hash = '#home';
      return;
    }
  }
  
  const saved = loadResults() || { timestamp: Date.now() };
  const dateEl = document.getElementById('results-date');
  if (dateEl) dateEl.textContent = new Date(saved.timestamp).toLocaleDateString();
  
  renderScoreCards('results-overview', state.scores, dimensions);
  renderBarChart('bar-chart-canvas', state.scores, dimensions);
  renderRadarChart('radar-chart-svg', state.scores, dimensions);
  
  renderDimensionDetails(state.scores, state.interpretations);
  renderProfile(state.profile);
  renderRecommendations(state.recommendations);
}

function renderDimensionDetails(scores, interpretations) {
  const container = document.getElementById('dimension-details');
  if (!container) return;
  container.innerHTML = '';
  
  const keys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'stability'];
  keys.forEach((key, index) => {
    const dim = dimensions[key];
    const score = scores[key] || 0;
    const interp = interpretations[key];
    
    const div = document.createElement('div');
    div.className = 'dimension-detail card';
    div.dataset.dimension = key;
    
    const expanded = index === 0;
    
    div.innerHTML = `
      <div class="dimension-detail-header" aria-expanded="${expanded}" role="button" tabindex="0">
        <div class="dimension-detail-title">
          <div class="dimension-color-bar" style="background-color: ${dim.color}"></div>
          <h3>${dim.name}</h3>
          <span class="dimension-score">${score}/100</span>
          <span class="dimension-band">${interp.bandLabel || interp.band}</span>
        </div>
        <svg class="expand-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
      <div class="dimension-detail-body ${expanded ? 'open' : ''}" style="${expanded ? 'display:block;' : 'display:none;'}">
        <p class="dimension-summary">${interp.summary}</p>
        
        <div class="detail-subsection">
          <h4>Strengths</h4>
          <ul>${interp.strengths.map(s => `<li>${s}</li>`).join('')}</ul>
        </div>
        <div class="detail-subsection">
          <h4>Potential Challenges</h4>
          <ul>${interp.challenges.map(c => `<li>${c}</li>`).join('')}</ul>
        </div>
        <div class="detail-subsection">
          <h4>Behavioral Tendencies</h4>
          <p>${interp.behavioral}</p>
        </div>
        <div class="detail-subsection">
          <h4>Communication Style</h4>
          <p>${interp.communication}</p>
        </div>
        <div class="detail-subsection">
          <h4>Work & Learning Preferences</h4>
          <p>${interp.workStyle}</p>
        </div>
        <div class="detail-subsection">
          <h4>Growth Suggestions</h4>
          <ul>${interp.growth.map(g => `<li>${g}</li>`).join('')}</ul>
        </div>
      </div>
    `;
    
    const header = div.querySelector('.dimension-detail-header');
    header.addEventListener('click', () => toggleDimension(header));
    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleDimension(header);
      }
    });
    
    container.appendChild(div);
  });
}

function toggleDimension(header) {
  const isExpanded = header.getAttribute('aria-expanded') === 'true';
  header.setAttribute('aria-expanded', !isExpanded);
  const body = header.nextElementSibling;
  if (!isExpanded) {
    body.style.display = 'block';
    body.classList.add('open');
  } else {
    body.style.display = 'none';
    body.classList.remove('open');
  }
}

function renderProfile(profile) {
  const container = document.getElementById('profile-section');
  if (!container) return;
  
  container.innerHTML = `
    <h2 class="section-title">Your Personality Profile</h2>
    <div class="card profile-card">
      <p class="profile-overview">${profile.overview}</p>
    </div>
    <div class="profile-grid" style="margin-top: var(--space-6);">
      <div class="card profile-item">
        <h4>Core Tendencies</h4>
        <p>${profile.coreTendencies}</p>
      </div>
      <div class="card profile-item">
        <h4>Natural Strengths</h4>
        <ul>${profile.strengths.map(s => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div class="card profile-item">
        <h4>Potential Challenges</h4>
        <ul>${profile.challenges.map(c => `<li>${c}</li>`).join('')}</ul>
      </div>
      <div class="card profile-item">
        <h4>Social Style</h4>
        <p>${profile.socialStyle}</p>
      </div>
      <div class="card profile-item">
        <h4>Communication Style</h4>
        <p>${profile.communicationStyle}</p>
      </div>
      <div class="card profile-item">
        <h4>Decision Making</h4>
        <p>${profile.decisionMaking}</p>
      </div>
      <div class="card profile-item">
        <h4>Learning & Work Style</h4>
        <p>${profile.learningWorkStyle}</p>
      </div>
      <div class="card profile-item">
        <h4>Growth Opportunities</h4>
        <ul>${profile.growthOpportunities.map(g => `<li>${g}</li>`).join('')}</ul>
      </div>
    </div>
  `;
}

function renderRecommendations(recommendations) {
  const container = document.getElementById('recommendations-section');
  if (!container) return;
  
  container.innerHTML = `
    <h2 class="section-title" style="margin-top: var(--space-12);">Personalized Recommendations</h2>
    <div class="recommendations-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-6); margin-top: var(--space-6);">
      <div class="card recommendation-card">
        <h4>💬 Communication Strategies</h4>
        <ul style="padding-left: var(--space-4); margin-top: var(--space-3);">${recommendations.communication.map(i => `<li style="margin-bottom: var(--space-2); color: var(--color-text-secondary);">${i}</li>`).join('')}</ul>
      </div>
      <div class="card recommendation-card">
        <h4>💼 Work & Study Strategies</h4>
        <ul style="padding-left: var(--space-4); margin-top: var(--space-3);">${recommendations.workStudy.map(i => `<li style="margin-bottom: var(--space-2); color: var(--color-text-secondary);">${i}</li>`).join('')}</ul>
      </div>
      <div class="card recommendation-card">
        <h4>🤝 Teamwork</h4>
        <ul style="padding-left: var(--space-4); margin-top: var(--space-3);">${recommendations.teamwork.map(i => `<li style="margin-bottom: var(--space-2); color: var(--color-text-secondary);">${i}</li>`).join('')}</ul>
      </div>
      <div class="card recommendation-card">
        <h4>⏰ Time Management</h4>
        <ul style="padding-left: var(--space-4); margin-top: var(--space-3);">${recommendations.timeManagement.map(i => `<li style="margin-bottom: var(--space-2); color: var(--color-text-secondary);">${i}</li>`).join('')}</ul>
      </div>
      <div class="card recommendation-card">
        <h4>🌱 Personal Development</h4>
        <ul style="padding-left: var(--space-4); margin-top: var(--space-3);">${recommendations.personalDevelopment.map(i => `<li style="margin-bottom: var(--space-2); color: var(--color-text-secondary);">${i}</li>`).join('')}</ul>
      </div>
    </div>
  `;
}

function selectLikertByValue(val) {
  const opt = document.querySelector(`#likert-scale .likert-option[data-value="${val}"]`);
  if (!opt) return;
  document.querySelectorAll('#likert-scale .likert-option').forEach(o => o.classList.remove('selected'));
  opt.classList.add('selected');
  const radio = opt.querySelector('input[type="radio"]');
  if (radio) {
    radio.checked = true;
    const q = state.shuffledQuestions[state.currentQuestionIndex];
    if (q) {
      state.answers[q.id] = val;
      saveProgress({
        answers: state.answers,
        currentIndex: state.currentQuestionIndex,
        shuffleSeed: state.shuffleSeed,
        timestamp: Date.now()
      });
      const valMsg = document.getElementById('validation-message');
      if (valMsg) valMsg.style.display = 'none';
    }
  }
}

function init() {
  initThemeToggle();
  initNavigation();
  
  const savedResults = loadResults();
  if (savedResults) {
    state.scores = savedResults.scores;
    state.interpretations = getAllInterpretations(savedResults.scores);
    state.profile = generateProfile(savedResults.scores);
    state.recommendations = generateRecommendations(savedResults.scores);
  }
  
  handleRoute();
  window.addEventListener('hashchange', handleRoute);
  
  window.addEventListener('themechange', () => {
    if (state.currentPage === 'results' && state.scores) {
      renderBarChart('bar-chart-canvas', state.scores, dimensions);
      renderRadarChart('radar-chart-svg', state.scores, dimensions);
    }
  });

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (state.currentPage === 'results' && state.scores) {
        renderBarChart('bar-chart-canvas', state.scores, dimensions);
        renderRadarChart('radar-chart-svg', state.scores, dimensions);
      }
    }, 150);
  });
  
  // Keyboard navigation during assessment
  window.addEventListener('keydown', (e) => {
    if (state.currentPage !== 'assessment' || !state.isAssessmentInProgress) return;
    
    // Ignore if modal is open
    const modal = document.getElementById('modal-overlay');
    if (modal && !modal.hasAttribute('hidden') && modal.classList.contains('active')) return;

    if (['1', '2', '3', '4', '5'].includes(e.key)) {
      selectLikertByValue(parseInt(e.key, 10));
    } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      handlePrev();
    }
  });

  window.addEventListener('beforeunload', (e) => {
    if (state.isAssessmentInProgress) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
  
  document.querySelectorAll('#cta-start, #cta-start-bottom, #cta-start-how, #cta-start-about').forEach(btn => {
    btn.addEventListener('click', startAssessment);
  });
  
  const likert = document.getElementById('likert-scale');
  if (likert) likert.addEventListener('click', handleLikertClick);
  
  const btnNext = document.getElementById('btn-next');
  if (btnNext) btnNext.addEventListener('click', handleNext);
  
  const btnPrev = document.getElementById('btn-prev');
  if (btnPrev) btnPrev.addEventListener('click', handlePrev);
  
  const btnPdf = document.getElementById('btn-download-pdf');
  if (btnPdf) btnPdf.addEventListener('click', () => generatePDF(state.scores, dimensions, state.interpretations, state.profile));
  
  const btnPrint = document.getElementById('btn-print');
  if (btnPrint) btnPrint.addEventListener('click', () => window.print());
  
  const btnRetake = document.getElementById('btn-retake');
  if (btnRetake) btnRetake.addEventListener('click', () => {
    showModal({
      title: 'Retake Assessment',
      body: 'Are you sure you want to retake the assessment? Your current results will be cleared.',
      confirmText: 'Retake',
      cancelText: 'Cancel',
      onConfirm: () => {
        clearResults();
        clearProgress();
        state.scores = null;
        state.interpretations = null;
        state.profile = null;
        state.recommendations = null;
        window.location.hash = '#home';
      }
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
