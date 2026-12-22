// These demonstrations only update their own page; they send and store no data.
const setupToggle = (root, render) => {
  const buttons = [...root.querySelectorAll('[data-mode]')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const peer of buttons) peer.setAttribute('aria-pressed', String(peer === button));
      render(button.dataset.mode);
    });
  }
};
const eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
for (const root of document.querySelectorAll('[data-demo]')) {
  const pick = selector => root.querySelector(selector);
  if (root.dataset.demo === 'castle') {
    setupToggle(root, mode => {
      pick('[data-prep]').textContent = mode === 'budget'
        ? 'Trek je voorraad en beloningen af. Bepaal welk deel van het tekort je wilt aanvullen binnen je maandbudget.'
        : 'Gebruik je voorraad en beloningen. Verzamel de grondstoffen die je nog tekortkomt.';
    });
  } else if (root.dataset.demo === 'bedrijf') {
    setupToggle(root, mode => {
      const draft = mode === 'draft';
      pick('[data-state]').textContent = draft ? 'CONCEPT · NIET GEPUBLICEERD' : 'HUIDIGE VERSIE';
      pick('[data-name]').textContent = draft ? 'Grondverzet & infrastructuur' : 'Grondverzet, bouw & infra';
    });
  } else if (root.dataset.demo === 'excel') {
    const invoices = [240, 450, 180];
    const button = pick('[data-pay]');
    button.addEventListener('click', () => {
      const paid = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(paid));
      const open = paid ? invoices.slice(1) : invoices;
      pick('[data-total]').textContent = eur.format(open.reduce((a, b) => a + b, 0));
      pick('[data-count]').textContent = `${open.length} openstaande facturen`;
    });
  }
  pick('.try-actions').hidden = false;
}
