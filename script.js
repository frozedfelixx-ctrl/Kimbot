
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) scale(1.02)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1)';
  });
});


const sakuraContainer = document.querySelector('.sakura-container');

function createSakura() {
  const sakura = document.createElement('div');
  sakura.classList.add('sakura');


  sakura.style.left = Math.random() * 100 + 'vw';
  sakura.style.animationDuration = 6 + Math.random() * 6 + 's';
  sakura.style.opacity = 0.5 + Math.random() * 0.5;
  sakura.style.width = 12 + Math.random() * 10 + 'px';
  sakura.style.height = 12 + Math.random() * 10 + 'px';

  sakuraContainer.appendChild(sakura);


  setTimeout(() => sakura.remove(), 12000);
}


setInterval(createSakura, 300);
