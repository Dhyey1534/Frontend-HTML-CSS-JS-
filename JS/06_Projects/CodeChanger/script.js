const button = document.querySelectorAll('.button');
const body = document.querySelector('body');

button.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    switch (e.target.id) {
      case 'royal-smoke':
        body.style.backgroundColor = '#6A0DAD';
        body.style.color = 'white';
        break;
      case 'dark-elegant':
        body.style.backgroundColor = '#0A1A2F';
        body.style.color = 'white';
        break;
      case 'obsidian-glow':
        body.style.backgroundColor = '#050505';
        body.style.color = 'white';
        break;
      case 'neon-dusk':
        body.style.backgroundColor = '#00D4FF';
        body.style.color = 'black';
        break;
    }
  });
});
