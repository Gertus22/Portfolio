
for (const button of document.querySelectorAll('button[data-scroll]')) {
  button.addEventListener('click', function(event) {
    event.preventDefault();
    event.stopPropagation();
    const section = document.getElementById(button.dataset.scroll);
    if(section) section.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start'});
  });
}
