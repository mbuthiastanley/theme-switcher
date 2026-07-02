const themes = [
    { name: "Daybreak", message: "Daybreak theme active — bright and clear." },
    { name: "Nightfall", message: "Nightfall theme active — calm and dark." },
    { name: "Meadow", message: "Meadow theme active — soft and green." }
  ];
  
  const themeButton = document.getElementById('theme-switcher-button');
  const themeDropdown = document.getElementById('theme-dropdown');
  const statusEl = document.querySelector('[aria-live="polite"]');
  
  let currentThemeClass = null;
  
  function openDropdown() {
    themeDropdown.hidden = false;
    themeButton.setAttribute('aria-expanded', 'true');
  }
  
  function closeDropdown() {
    themeDropdown.hidden = true;
    themeButton.setAttribute('aria-expanded', 'false');
  }
  
  themeButton.addEventListener('click', function() {
    const isOpen = themeButton.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeDropdown();
    } else {
      openDropdown();
    }
  });
  
  themeDropdown.addEventListener('click', function(event) {
    const menuItem = event.target.closest('[role="menuitem"]');
    if (!menuItem) return;
  
    const theme = themes.find(function(t) {
      return menuItem.id === `theme-${t.name.toLowerCase()}`;
    });
    if (!theme) return;
  
    if (currentThemeClass) {
      document.body.classList.remove(currentThemeClass);
    }
    currentThemeClass = `theme-${theme.name.toLowerCase()}`;
    document.body.classList.add(currentThemeClass);
  
    statusEl.textContent = theme.message;
  
    closeDropdown();
  });



















































































































































































  