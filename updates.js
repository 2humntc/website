document.querySelector('.sidebar-updates').innerHTML = `
  <h2 class="sidebar-title">Updates</h2>
  <ul class="update-list">
    <li><span class="update-date"><div data-i18n-html="jan">Jan.</div> 29th, 2027</span>Fifteenth meeting, it's a big one don't miss it!</li>
    <li><span class="update-date"><div data-i18n-html="jan">Jan.</div> 22nd, 2027</span>First meeting of Spring 2027, Fourteenth meeting overall</li>
    <li><span class="update-date"><div data-i18n-html="jan">Jan.</div> 1st, 2027</span>New Years Eve</li>
    <li><span class="update-date"><div data-i18n-html="dec">Dec.</div> 31st, 2026</span>New Years Eve</li>
    <li><span class="update-date"><div data-i18n-html="dec">Dec.</div> 31st, 2026</span>Comiket 109 ends</li>
    <li><span class="update-date"><div data-i18n-html="dec">Dec.</div> 29th, 2026</span>Comiket 109 commences</li>
    <li><span class="update-date"><div data-i18n-html="dec">Dec.</div> 25th, 2026</span>Merry Christmas!</li>
    <li><span class="update-date"><div data-i18n-html="dec">Dec.</div> 16th, 2026</span>Thirteenth Meeting</li>
    <li><span class="update-date"><div data-i18n-html="dec">Dec.</div> 11th, 2026</span>Twelfth Meeting</li>
    <li><span class="update-date"><div data-i18n-html="dec">Dec.</div> 4th, 2026</span>Eleventh Meeting</li>
    <li><span class="update-date"><div data-i18n-html="nov">Nov.</div> 25, 2026</span>🦃Before Thanksgiving🦃</li>
    <li><span class="update-date"><div data-i18n-html="nov">Nov.</div> 13, 2026</span>Eighth meeting, thankfully, nothing unfortunate happened today!</li>
    <li><span class="update-date"><div data-i18n-html="nov">Nov.</div> 6, 2026</span>Seventh meeting, good turnout, lots of fun was had today</li>
    <li><span class="update-date"><div data-i18n-html="oct">Oct.</div> 31, 2026</span>🎃Happy Halloween🎃</li>
    <li><span class="update-date"><div data-i18n-html="oct">Oct.</div> 30, 2026</span>Sixth meeting, lots of food was brought for the holiday season</li>
    <li><span class="update-date"><div data-i18n-html="oct">Oct.</div> 23, 2026</span>Fifth meeting, 🍕</li>
    <li><span class="update-date"><div data-i18n-html="oct">Oct.</div> 16, 2026</span><div data-i18n-html="upd10"> Our fourth meeting! Now until 6:30 PM!</div></li>
    <li><span class="update-date"><div data-i18n-html="oct">Oct.</div> 9, 2026</span><div data-i18n-html="upd09">Our third meeting! Really discuss a lot!</div></li>
    <li><span class="update-date"><div data-i18n-html="oct">Oct.</div> 2, 2026</span><div data-i18n-html="upd8">Our second meeting...</div></li>
    <li><span class="update-date"><div data-i18n-html="sept">Sept.</div> 25, 2026</span><div data-i18n-html="upd7">Our first meeting!</div></li>
    <li><span class="update-date"><div data-i18n-html="sept">Sept.</div> 20, 2026</span><div data-i18n-html="upd6"> We have a playlist now</div></li>
    <li><span class="update-date"><div data-i18n-html="sept">Sept.</div> 10, 2026</span><div data-i18n-html="upd5"> Instagram page opened</div></li>
    <li><span class="update-date"><div data-i18n-html="sept">Sept.</div> 9, 2026</span><div data-i18n-html="upd4"> Touhou EoSD New Classic released</div></li>
    <li><span class="update-date"><div data-i18n-html="sept">Sept.</div> 9, 2026</span><div data-i18n-html="upd3">BAKA BAKA</div></li>
    <li><span class="update-date"><div data-i18n-html="sept">Sept.</div> 7, 2026</span><div data-i18n-html="upd2">Website opened</div></li>
    <li><span class="update-date"><div data-i18n-html="sept">Sept.</div> 7, 2026</span><div data-i18n-html="upd1">Welcome to the UMN Touhou Club!</div></li>
  </ul>
  <button type="button" class="update-more-btn" data-i18n="updates_show_more">Show more</button>
`;

(function () {
  const sidebar = document.querySelector('.sidebar-updates');
  const list = sidebar.querySelector('.update-list');
  const button = sidebar.querySelector('.update-more-btn');
  const visibleCount = 25;
  const items = Array.from(list.children);

  if (items.length <= visibleCount) {
    button.remove();
    return;
  }

  items.slice(visibleCount).forEach(li => li.classList.add('update-extra'));

  let overlay = null;

  function onKey(e) {
    if (e.key === 'Escape') closeModal();
  }

  function closeModal() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.body.classList.remove('update-modal-open');
    document.removeEventListener('keydown', onKey);
    button.focus();
  }

  function openModal() {
    overlay = document.createElement('div');
    overlay.className = 'update-modal-overlay';
    overlay.innerHTML = `
      <div class="update-modal" role="dialog" aria-modal="true">
        <button type="button" class="update-modal-close" aria-label="Close">&times;</button>
        <h2 class="sidebar-title">Updates</h2>
      </div>
    `;
    const full = list.cloneNode(true);
    full.querySelectorAll('.update-extra').forEach(li => li.classList.remove('update-extra'));
    overlay.querySelector('.update-modal').appendChild(full);
    overlay.addEventListener('click', e => {
      if (e.target === overlay || e.target.closest('.update-modal-close')) closeModal();
    });
    document.body.appendChild(overlay);
    document.body.classList.add('update-modal-open');
    document.addEventListener('keydown', onKey);
    overlay.querySelector('.update-modal-close').focus();
  }

  button.addEventListener('click', openModal);
})();
