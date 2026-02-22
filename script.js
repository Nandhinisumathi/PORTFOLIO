
document.getElementById('contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  document.querySelector('#contact .container').innerHTML = `
    <h2>Thanks, ${name}!</h2>
    <p>Your message has been sent. I'll get back to you soon.</p>
  `;
});


const faders = document.querySelectorAll('section');
const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, appearOptions);

faders.forEach(section => {
  section.classList.add('fade-section');
  appearOnScroll.observe(section);
});
