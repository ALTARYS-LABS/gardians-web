(function () {
  'use strict';

  var form   = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  if (!form || !status) return;

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function clearError(input) {
    input.classList.remove('error');
    var errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) errorEl.remove();
  }

  function showError(input, message) {
    input.classList.add('error');
    clearError(input);
    input.classList.add('error');
    var errorEl = document.createElement('span');
    errorEl.className = 'form-error';
    errorEl.textContent = message;
    input.parentElement.appendChild(errorEl);
  }

  function validateForm() {
    var valid = true;

    var nom = form.querySelector('#nom');
    var email = form.querySelector('#email');
    var message = form.querySelector('#message');

    // Clear previous errors
    [nom, email, message].forEach(clearError);

    if (!nom.value.trim()) {
      showError(nom, 'Veuillez saisir votre nom.');
      valid = false;
    }

    if (!email.value.trim()) {
      showError(email, 'Veuillez saisir votre email.');
      valid = false;
    } else if (!isValidEmail(email.value.trim())) {
      showError(email, 'Format d\'email invalide.');
      valid = false;
    }

    if (!message.value.trim()) {
      showError(message, 'Veuillez saisir votre message.');
      valid = false;
    }

    return valid;
  }

  // Clear error on input
  form.querySelectorAll('input, textarea').forEach(function (input) {
    input.addEventListener('input', function () {
      clearError(input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    status.className = 'form-status';
    status.textContent = '';

    if (!validateForm()) return;

    var btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Envoi en cours…';

    // Static form - simulate submission
    // TODO: Connect to Formspree or Netlify Forms in production
    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = 'Envoyer le message';
      status.className = 'form-status form-status--success';
      status.textContent = 'Votre message a été envoyé. Notre équipe vous contactera dans les plus brefs délais.';
      form.reset();
    }, 800);
  });
}());

/* Formulaire de candidature (section Recrutement) */
(function () {
  'use strict';

  var form   = document.getElementById('candidature-form');
  var status = document.getElementById('candidature-status');

  if (!form || !status) return;

  var MAX_SIZE = 5 * 1024 * 1024;
  var EXTENSIONS = /\.(pdf|docx?)$/i;

  function clearError(input) {
    input.classList.remove('error');
    input.removeAttribute('aria-invalid');
    var errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) errorEl.remove();
  }

  function showError(input, message) {
    clearError(input);
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
    var errorEl = document.createElement('span');
    errorEl.className = 'form-error';
    errorEl.textContent = message;
    input.parentElement.appendChild(errorEl);
  }

  function validateForm() {
    var valid = true;
    var nom = form.querySelector('#c-nom');
    var tel = form.querySelector('#c-tel');
    var cv  = form.querySelector('#c-cv');

    [nom, tel, cv].forEach(clearError);

    if (!nom.value.trim()) {
      showError(nom, 'Veuillez saisir votre nom.');
      valid = false;
    }

    if (!tel.value.trim()) {
      showError(tel, 'Veuillez saisir votre numéro de téléphone.');
      valid = false;
    } else if (tel.value.replace(/\D/g, '').length < 8) {
      showError(tel, 'Numéro de téléphone incomplet.');
      valid = false;
    }

    var file = cv.files && cv.files[0];
    if (!file) {
      showError(cv, 'Veuillez joindre votre CV ou votre lettre de motivation.');
      valid = false;
    } else if (!EXTENSIONS.test(file.name)) {
      showError(cv, 'Format accepté : PDF, DOC ou DOCX.');
      valid = false;
    } else if (file.size > MAX_SIZE) {
      showError(cv, 'Le fichier dépasse 5 Mo.');
      valid = false;
    }

    if (!valid) {
      var first = form.querySelector('.error');
      if (first) first.focus();
    }
    return valid;
  }

  form.querySelectorAll('input').forEach(function (input) {
    input.addEventListener(input.type === 'file' ? 'change' : 'input', function () {
      clearError(input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    status.className = 'form-status';
    status.textContent = '';

    if (!validateForm()) return;

    var btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Envoi en cours…';

    // Static form - simulate submission
    // TODO: Connect to Formspree or equivalent in production
    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = 'Envoyer ma candidature';
      status.className = 'form-status form-status--success';
      status.textContent = 'Votre candidature a été envoyée. Nous vous contacterons si votre profil correspond à nos besoins.';
      form.reset();
    }, 800);
  });
}());
