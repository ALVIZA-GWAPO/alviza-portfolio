// Smooth scroll for nav links
document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Scroll reveal for sections
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  observer.observe(section);
});
// Open project modal
function openProject(imgSrc) {
  document.getElementById("projectModal").style.display = "block";
  document.getElementById("modalImg").src = imgSrc;
}

// Close project modal
function closeProject() {
  document.getElementById("projectModal").style.display = "none";
}
