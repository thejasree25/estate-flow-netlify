(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  $('#year').textContent = new Date().getFullYear();

  // Responsive navigation
  const menuToggle = $('#menu-toggle');
  const nav = $('#main-nav');
  menuToggle?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  $$('#main-nav a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  // The supplied OmniDimension snippet uses this button ID to open its widget.
  // All visible voice-assistant buttons trigger the same widget button.
  const openVoiceWidget = () => {
    const widgetButton = $('#omni-open-widget-btn');
    if (widgetButton) widgetButton.click();
    else alert('The voice assistant is still loading. Please wait a moment and try again.');
  };
  ['#header-call-btn', '#hero-call-btn', '#band-call-btn'].forEach(selector => {
    $(selector)?.addEventListener('click', openVoiceWidget);
  });

  // Demo property filters. Replace sample cards with verified live listings before launch.
  const cards = $$('.property-card');
  const locationFilter = $('#location-filter');
  const typeFilter = $('#type-filter');
  const budgetFilter = $('#budget-filter');
  const emptyState = $('#empty-state');

  function filterProperties() {
    const location = locationFilter.value;
    const type = typeFilter.value;
    const budget = budgetFilter.value;
    let visible = 0;
    cards.forEach(card => {
      const price = Number(card.dataset.price);
      const matchesLocation = location === 'all' || card.dataset.location === location;
      const matchesType = type === 'all' || card.dataset.type === type;
      const matchesBudget = budget === 'all' ||
        (budget === 'under-50' && price < 50) ||
        (budget === '50-100' && price >= 50 && price <= 100) ||
        (budget === 'over-100' && price > 100);
      const show = matchesLocation && matchesType && matchesBudget;
      card.hidden = !show;
      if (show) visible++;
    });
    emptyState.hidden = visible !== 0;
    $('#homes').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('#search-btn')?.addEventListener('click', filterProperties);
  [locationFilter, typeFilter, budgetFilter].forEach(el => el?.addEventListener('change', filterProperties));

  // Local save/favourite interaction (not synced to an account).
  $$('.favorite').forEach(button => button.addEventListener('click', () => {
    const saved = button.classList.toggle('saved');
    button.textContent = saved ? '♥' : '♡';
    button.setAttribute('aria-pressed', String(saved));
  }));

  // Enquiry buttons preselect the property name in the optional message field.
  $$('.enquire-btn').forEach(button => button.addEventListener('click', () => {
    const message = $('#message');
    message.value = `I'm interested in ${button.dataset.property}. Please share more details.`;
    $('#contact').scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => $('#name').focus({ preventScroll: true }), 450);
  }));
})();
