import { saveTheme, loadTheme } from './storage.js';

export function showModal({ title, body, confirmText, cancelText, onConfirm, onCancel }) {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalActions = document.getElementById('modal-actions');
  
  if (modalTitle) modalTitle.textContent = title;
  if (modalBody) modalBody.textContent = body;
  
  if (modalActions) {
    modalActions.innerHTML = '';
    
    if (cancelText) {
      const cancelBtn = document.createElement('button');
      cancelBtn.className = 'btn btn-secondary';
      cancelBtn.textContent = cancelText;
      cancelBtn.onclick = () => {
        hideModal();
        if (onCancel) onCancel();
      };
      modalActions.appendChild(cancelBtn);
    }
    
    if (confirmText) {
      const confirmBtn = document.createElement('button');
      confirmBtn.className = 'btn btn-primary';
      confirmBtn.textContent = confirmText;
      confirmBtn.onclick = () => {
        hideModal();
        if (onConfirm) onConfirm();
      };
      modalActions.appendChild(confirmBtn);
    }
  }
  
  overlay.removeAttribute('hidden');
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      hideModal();
      if (onCancel) onCancel();
      document.removeEventListener('keydown', handleKeyDown);
    }
  };
  document.addEventListener('keydown', handleKeyDown);
  
  const focusable = overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (focusable.length) {
    focusable[focusable.length - 1].focus();
  }
}

export function hideModal() {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('hidden', '');
  }
}

export function showToast(message, type = 'info', duration = 3200) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('toast-fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, duration);
}

export function scrollToTop(smooth = true) {
  window.scrollTo({
    top: 0,
    behavior: smooth ? 'smooth' : 'auto'
  });
}

export function setLoading(element, isLoading) {
  if (!element) return;
  if (isLoading) {
    element.classList.add('loading');
    element.disabled = true;
  } else {
    element.classList.remove('loading');
    element.disabled = false;
  }
}

export function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  
  const saved = loadTheme();
  let theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  document.documentElement.dataset.theme = theme;
  
  toggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
    window.dispatchEvent(new Event('themechange'));
  });
}

export function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const siteHeader = document.getElementById('site-header');
  
  if (!navToggle || !siteHeader) return;
  
  navToggle.addEventListener('click', () => {
    siteHeader.classList.toggle('nav-open');
    const isOpen = siteHeader.classList.contains('nav-open');
    navToggle.setAttribute('aria-expanded', isOpen.toString());
  });
  
  document.querySelectorAll('#site-header nav a').forEach(link => {
    link.addEventListener('click', () => {
      siteHeader.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
  
  document.addEventListener('click', (e) => {
    if (siteHeader.classList.contains('nav-open') && !siteHeader.contains(e.target)) {
      siteHeader.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}
