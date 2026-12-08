
const faqItems = document.querySelectorAll('.faq-item');
const infoCard = document.getElementById('info-card');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  const targetId = item.dataset.target;

  question.addEventListener('click', () => {

    faqItems.forEach(i => {
      if (i !== item) i.classList.remove('active');
    });
    item.classList.toggle('active');

    if (targetId) {
      const questionText = question.textContent.trim();

      infoCard.innerHTML = `
        <h3>${questionText}</h3>
        ${answer.innerHTML}
      `;
    } else {
      infoCard.innerHTML = '';
    }
  });
});




document.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.slide');
  const indicators = document.querySelectorAll('.indicator');
  let currentSlide = 0;
  let autoSlideInterval;

  function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    currentSlide = (n + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');

    resetAutoSlide();
  }

  indicators.forEach((indicator, i) => {
    indicator.addEventListener('click', () => showSlide(i));
  });

  function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 5000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  startAutoSlide();

  showSlide(0);
  
});


