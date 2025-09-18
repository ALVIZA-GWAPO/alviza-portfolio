// ✅ Smooth scroll for nav links
document.querySelectorAll('.sidebar a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ✅ Reveal sections + animate skills
const sections = document.querySelectorAll('.section');

const sectionObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');

      // 🎯 animate skill bars
      if (entry.target.id === 'skills') {
        entry.target.querySelectorAll('.skill-bar span').forEach(bar => {
          const targetWidth = bar.dataset.width; // use data-width attribute
          bar.style.width = targetWidth;
        });
      }

      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => sectionObserver.observe(section));

// ✅ Modal open/close for projects
function openProject(imgSrc) {
  document.getElementById("projectModal").style.display = "flex";
  document.getElementById("modalImg").src = imgSrc;
}

function closeProject() {
  document.getElementById("projectModal").style.display = "none";
}
