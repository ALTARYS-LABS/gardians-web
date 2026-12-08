/* Formulaires de devis et de candidature : validation et envoi Formspree */
(function () {
  var cfg = window.GA_CONFIG || {};
  var ids = cfg.formspree || {};
  var cv = cfg.cv || { maxSizeMb: 5, extensions: ['.pdf', '.doc', '.docx'] };
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var MSG = {
    required: 'Ce champ est obligatoire.',
    email: 'Saisissez une adresse e-mail valide, par exemple nom@domaine.ci.',
    phone: 'Saisissez un numéro de téléphone valide (au moins 8 chiffres).',
    minlength: function (n) { return 'Saisissez au moins ' + n + ' caractères.'; },
    cvType: 'Format non accepté. Formats acceptés : ' + cv.extensions.join(', ').replace(/\./g, '').toUpperCase() + '.',
    cvSize: 'Fichier trop volumineux : ' + cv.maxSizeMb + ' Mo maximum.',
    ok: {
      devis: 'Merci, votre demande a bien été envoyée. Nous vous répondons sous 72h.',
      candidature: 'Merci, votre candidature a bien été envoyée. Nous vous recontactons.'
    },
    notConfigured: "L'envoi en ligne n'est pas encore activé. Appelez-nous au 27 21 756 205 ou écrivez à contact@gardians.ci.",
    error: "L'envoi a échoué. Réessayez dans un instant, ou appelez-nous au 27 21 756 205."
  };

  // Indication de format et de taille alignée sur la configuration
  document.querySelectorAll('[data-cv-hint]').forEach(function (el) {
    el.textContent = 'Formats ' + cv.extensions.join(', ').replace(/\./g, '').toUpperCase() + ', ' + cv.maxSizeMb + ' Mo maximum.';
  });

  function validateField(field) {
    var v = field.type === 'file' ? '' : field.value.trim();
    if (field.required) {
      if (field.type === 'file' ? field.files.length === 0 : v === '') return MSG.required;
    }
    if (field.type === 'email' && v && !EMAIL_RE.test(v)) return MSG.email;
    if (field.dataset.validate === 'phone' && v) {
      var digits = v.replace(/\D/g, '');
      if (!/^[+\d\s().-]+$/.test(v) || digits.length < 8 || digits.length > 15) return MSG.phone;
    }
    var min = parseInt(field.getAttribute('minlength'), 10);
    if (min && v && v.length < min) return MSG.minlength(min);
    if (field.dataset.validate === 'cv' && field.files.length) {
      var f = field.files[0];
      var name = f.name.toLowerCase();
      var okExt = cv.extensions.some(function (ext) { return name.slice(-ext.length) === ext; });
      if (!okExt) return MSG.cvType;
      if (f.size > cv.maxSizeMb * 1024 * 1024) return MSG.cvSize;
    }
    return '';
  }

  function showError(field, msg) {
    var err = document.getElementById(field.id + '-err');
    if (msg) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    if (err) err.textContent = msg;
  }

  function setStatus(form, type, text) {
    var s = form.querySelector('.form-status');
    s.className = 'form-status' + (type ? ' form-status--' + type : '');
    s.textContent = text;
  }

  document.querySelectorAll('form[data-form]').forEach(function (form) {
    var kind = form.dataset.form;
    var fields = Array.prototype.slice.call(form.querySelectorAll('.field__input'));
    var btn = form.querySelector('button[type="submit"]');
    var btnLabel = btn.textContent;

    // Revalidation à la volée une fois qu'une erreur est affichée
    fields.forEach(function (field) {
      var evt = field.type === 'file' || field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(evt, function () {
        if (field.getAttribute('aria-invalid') === 'true' || field.type === 'file') showError(field, validateField(field));
      });
      field.addEventListener('blur', function () {
        if (field.value) showError(field, validateField(field));
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setStatus(form, '', '');
      var firstInvalid = null;
      fields.forEach(function (field) {
        var msg = validateField(field);
        showError(field, msg);
        if (msg && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      var id = (ids[kind] || '').trim();
      if (!id) {
        setStatus(form, 'error', MSG.notConfigured);
        console.warn('forms.js : identifiant Formspree manquant pour "' + kind + '" dans js/config.js');
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Envoi en cours...';
      fetch('https://formspree.io/f/' + encodeURIComponent(id), {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        fields.forEach(function (f) { showError(f, ''); });
        setStatus(form, 'ok', MSG.ok[kind]);
      }).catch(function (err) {
        console.error('forms.js : envoi échoué', err);
        setStatus(form, 'error', MSG.error);
      }).then(function () {
        btn.disabled = false;
        btn.textContent = btnLabel;
      });
    });
  });
})();
