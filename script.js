// Smooth scroll offset fix for fixed header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (!target) return;

    const headerOffset = 80;
    const elementPosition = target.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  });
});


// Reveal on scroll animation
const revealElements = document.querySelectorAll(
  ".card, .hero-card, .project-screenshot-card, .lab-card"
);

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
};

revealElements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// Button hover glow effect
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    btn.style.background = `
      radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.15), transparent 40%),
      ${btn.classList.contains("primary") ? "#c2a47e" : "transparent"}
    `;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.background = btn.classList.contains("primary")
      ? "#c2a47e"
      : "transparent";
  });
});


// Three.js subtle hero particle wave
const canvas = document.getElementById("hero-3d");

if (canvas && typeof THREE !== "undefined") {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  camera.position.z = 8;

  const particlesCount = 1800;
  const positions = new Float32Array(particlesCount * 3);

  for (let i = 0; i < particlesCount; i++) {
    const i3 = i * 3;

    positions[i3] = (Math.random() - 0.5) * 10;
    positions[i3 + 1] = (Math.random() - 0.5) * 6;
    positions[i3 + 2] = (Math.random() - 0.5) * 5;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xc2a47e,
    size: 0.045,
    transparent: true,
    opacity: 0.95
  });

  const particles = new THREE.Points(geometry, material);

  particles.position.x = -2.2;
  particles.position.y = 0;

  scene.add(particles);

  function animateHeroParticles() {
    requestAnimationFrame(animateHeroParticles);

    const positionArray = geometry.attributes.position.array;
    const time = Date.now() * 0.0006;

    for (let i = 0; i < particlesCount; i++) {
      const i3 = i * 3;
      const x = positionArray[i3];

      positionArray[i3 + 1] += Math.sin(time + x) * 0.0015;
    }

    geometry.attributes.position.needsUpdate = true;

    particles.rotation.y += 0.0008;
    particles.rotation.x += 0.0003;

    renderer.render(scene, camera);
  }

  animateHeroParticles();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}
// Project lamp showcase

const projectLamp = document.getElementById("projectLamp");

const showcaseImage = document.getElementById("showcaseImage");
const showcaseTitle = document.getElementById("showcaseTitle");
const showcaseDescription = document.getElementById("showcaseDescription");
const showcaseLink = document.getElementById("showcaseLink");

const showcaseProjects = [
  {
    title: "JF Stone & Build",
    description:
      "A premium stonework, patios and landscaping website built to generate enquiries.",
    image: "images/jf-stone-build-preview.jpg",
    alt: "JF Stone & Build website screenshot",
    link: "https://jfstoneandbuildsouthlakes.co.uk",
    live: true
  },

  {
    title: "Nick Martin Plumbing & Building",
    description:
      "A premium plumbing and bathroom renovation website currently in development.",
    image: "images/nick-martin-preview.jpg",
    alt: "Nick Martin Plumbing & Building website screenshot",
    link: "#",
    live: false
  },

  {
    title: "Lakes Project Solutions",
    description:
      "A clean local-business concept focused on trust, clarity and modern layout design.",
    image: "images/lakes-project-preview.jpg",
    alt: "Lakes Project Solutions website screenshot",
    link: "#",
    live: false
  },

  {
    title: "Web Design Portfolio",
    description:
      "A dark animated portfolio concept using motion, interaction and modern UI styling.",
    image: "images/portfolio-preview.jpg",
    alt: "JF Web Design portfolio screenshot",
    link: "#top",
    live: true
  }
];

let currentProject = 0;

if (
  projectLamp &&
  showcaseImage &&
  showcaseTitle &&
  showcaseDescription
) {

  projectLamp.addEventListener("click", () => {

    currentProject++;

    if (currentProject >= showcaseProjects.length) {
      currentProject = 0;
    }

    const project = showcaseProjects[currentProject];

    // lamp pulse
    projectLamp.classList.remove("lamp-active");
    void projectLamp.offsetWidth;
    projectLamp.classList.add("lamp-active");

    // image fade
    showcaseImage.classList.add("changing");

    setTimeout(() => {

      showcaseImage.src = project.image;
      showcaseImage.alt = project.alt;

      showcaseTitle.textContent = project.title;
      showcaseDescription.textContent = project.description;
      showcaseLink.href = project.link;

if (project.live) {

  showcaseLink.textContent = "View Live Site";
  showcaseLink.classList.remove("coming-soon");

} else {

  showcaseLink.textContent = "Launching Soon";
  showcaseLink.classList.add("coming-soon");

}

      showcaseImage.classList.remove("changing");

    }, 250);

  });

}


// Mouse reactive showcase tilt

const projectDisplay = document.getElementById("projectDisplay");

if (projectDisplay) {

  projectDisplay.addEventListener("mousemove", e => {

    const rect = projectDisplay.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;

    projectDisplay.style.transform = `
      perspective(1200px)
      rotateY(${rotateY}deg)
      rotateX(${rotateX}deg)
      translateY(-4px)
    `;

    projectDisplay.style.setProperty("--x", `${x}px`);
    projectDisplay.style.setProperty("--y", `${y}px`);

  });

  projectDisplay.addEventListener("mouseleave", () => {

    projectDisplay.style.transform = `
      perspective(1200px)
      rotateY(0deg)
      rotateX(0deg)
      translateY(0px)
    `;

  });

}// Mobile menu

const mobileToggle = document.getElementById("mobileToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (mobileToggle && mobileMenu) {

  mobileToggle.addEventListener("click", () => {

    mobileToggle.classList.toggle("active");
    mobileMenu.classList.toggle("active");

  });

  mobileMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      mobileToggle.classList.remove("active");
      mobileMenu.classList.remove("active");

    });

  });

}