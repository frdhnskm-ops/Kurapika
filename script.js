const palettes = {
  dark: {
    '--bg-dark': '#550011',
    '--section-bg': '#600505',
    '--text-light': '#ffaabb',
    '--crimson': '#f3c9d0',
    '--link-hover': '#fff'
  },
  light: {
    '--bg-dark': '#fff0f5',
    '--section-bg': '#ffe4ee',
    '--text-light': '#600505',
    '--crimson': '#dc143c',
    '--link-hover': '#a00030'
  }
};

function switchPalette(paletteName) {
  const palette = palettes[paletteName];
  if (!palette) return;
  Object.entries(palette).forEach(([varName, value]) => {
    document.documentElement.style.setProperty(varName, value);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.createElement('button');
  btn.textContent = 'Change Theme';
  btn.style.position = 'fixed';
  btn.style.top = '20px';
  btn.style.right = '20px';
  btn.style.zIndex = '1000';
  btn.style.padding = '10px 18px';
  btn.style.background = 'var(--crimson)';
  btn.style.color = 'var(--section-bg)';
  btn.style.border = 'none';
  btn.style.borderRadius = '8px';
  btn.style.cursor = 'pointer';

  let current = 'light';
  btn.onclick = () => {
    current = current === 'light' ? 'dark' : 'light';
    switchPalette(current);
  };

  document.body.appendChild(btn);
  switchPalette(current);
});
