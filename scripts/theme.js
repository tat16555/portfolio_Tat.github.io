try {
  const choice = localStorage.getItem('tat-theme');
  if (['light','dark'].includes(choice)) document.documentElement.dataset.theme = choice;
} catch { /* Follow the system preference. */ }
