/* ===========================
   1. MOBILE NAVIGATION
============================ */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIconOpen = document.getElementById('menuIconOpen');
const menuIconClose = document.getElementById('menuIconClose');

menuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden', !isHidden);
  mobileMenu.classList.toggle('flex', isHidden);
  menuIconOpen.classList.toggle('hidden', isHidden);
  menuIconClose.classList.toggle('hidden', !isHidden);
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    menuIconOpen.classList.remove('hidden');
    menuIconClose.classList.add('hidden');
  });
});

/* ===========================
   2. 3D PERSPECTIVE CARD TILT
   (faqat hover qo‘llaydigan qurilmalar uchun)
============================ */
const canHover = window.matchMedia('(hover: hover)').matches;

if (canHover) {
  document.querySelectorAll('.tilt-card').forEach(card => {
    const glare = card.querySelector('.tilt-glare');

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      if (glare) {
        glare.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
        glare.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.35s ease, box-shadow 0.3s ease';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/* ===========================
   3. PROJECT PREVIEW MODAL
============================ */
const projectsData = {
  mudarris: {
    category: "E-Commerce · Real Loyiha",
    title: "Mudarris Shop",
    desc: "Mudarris maktabi o'quvchilari va o'qituvchilari uchun barcha kerakli mahsulotlar do'koni. Savat tizimi, buyurtma tasdiqlash oynasi va manzil/aloqa bo'limi bilan.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    url: "https://mudarrisshop1.netlify.app/"
  },
  soundmax: {
    category: "Landing Page · Audio Do'kon",
    title: "SoundMax",
    desc: "AirPods, Galaxy Buds va Redmi Buds audio qurilmalari uchun zamonaviy do'kon sahifasi. Statistika bloklari, afzalliklar va mobil menyu bilan.",
    tech: ["HTML5", "CSS3", "JavaScript", "Mobile Menu"],
    url: "https://soundmax1.netlify.app/"
  },
  uzauto: {
    category: "Web App · Avtomobil Katalogi",
    title: "UzAuto",
    desc: "Avtomobillar uchun zamonaviy veb-sahifa va katalog loyihasi. Tezkor interfeys va Vercel platformasida joylashtirilgan.",
    tech: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    url: "https://uzauto-seven.vercel.app/"
  }
};

const modal = document.getElementById('projectModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalPanel = document.getElementById('modalPanel');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalCloseSecondary = document.getElementById('modalCloseSecondary');

function openProjectModal(id) {
  const data = projectsData[id];
  if (!data) return;

  document.getElementById('modalCategory').textContent = data.category;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalDesc').textContent = data.desc;
  document.getElementById('modalLink').href = data.url;

  const techContainer = document.getElementById('modalTech');
  techContainer.innerHTML = data.tech.map(t =>
    `<span class="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-cyan-300">${t}</span>`
  ).join('');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  requestAnimationFrame(() => {
    modalBackdrop.classList.remove('opacity-0');
    modalPanel.classList.remove('scale-95', 'opacity-0');
  });
}

function closeProjectModal() {
  if (modal.classList.contains('hidden')) return;
  modalBackdrop.classList.add('opacity-0');
  modalPanel.classList.add('scale-95', 'opacity-0');
  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 250);
}

document.querySelectorAll('[data-project-id]').forEach(card => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('.stop-prop')) return;
    openProjectModal(card.getAttribute('data-project-id'));
  });
});

closeModalBtn.addEventListener('click', closeProjectModal);
modalCloseSecondary.addEventListener('click', closeProjectModal);
modalBackdrop.addEventListener('click', closeProjectModal);

// Escape tugmasi bilan modalni yopish
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeProjectModal();
});

/* ===========================
   4. COPY TO CLIPBOARD + TOAST
   (zamonaviy API + fallback)
============================ */
let toastTimer;

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('opacity-0', 'translate-y-4');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4');
  }, 2400);
}

function fallbackCopy(text) {
  const input = document.createElement('textarea');
  input.value = text;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    console.error('Nusxalashda xato:', err);
  }
  document.body.removeChild(input);
}

async function copyText(text, message) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      fallbackCopy(text);
    }
  } else {
    fallbackCopy(text);
  }
  showToast(message);
}

/* ===========================
   5. THREE.JS 3D HERO SCENE
   (silliq aylanish + mouse lerp)
============================ */
window.addEventListener('load', () => {
  const container = document.getElementById('hero-canvas-container');
  if (!container || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 7;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Wireframe Floating Icosahedron
  const geo = new THREE.IcosahedronGeometry(2.6, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x3b82f6,
    wireframe: true,
    transparent: true,
    opacity: 0.22
  });
  const icosahedron = new THREE.Mesh(geo, wireMat);
  icosahedron.position.x = window.innerWidth >= 1024 ? 2.4 : 0;
  scene.add(icosahedron);

  // Particle Constellation
  const particleCount = 160;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 16;
  }
  const particlesGeo = new THREE.BufferGeometry();
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particlesMat = new THREE.PointsMaterial({
    color: 0x22d3ee,
    size: 0.055,
    transparent: true,
    opacity: 0.65
  });
  const particles = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particles);

  let baseRotX = 0;
  let baseRotY = 0;
  let mouseX = 0;
  let mouseY = 0;
  let smoothMouseX = 0;
  let smoothMouseY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
  });

  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    icosahedron.position.x = window.innerWidth >= 1024 ? 2.4 : 0;
  });

  function animate() {
    requestAnimationFrame(animate);

    baseRotY += 0.003;
    baseRotX += 0.0015;
    smoothMouseX += (mouseX - smoothMouseX) * 0.05;
    smoothMouseY += (mouseY - smoothMouseY) * 0.05;

    icosahedron.rotation.y = baseRotY + smoothMouseX * 0.6;
    icosahedron.rotation.x = baseRotX + smoothMouseY * 0.6;

    particles.rotation.y -= 0.0006;
    particles.rotation.x = smoothMouseY * 0.15;

    renderer.render(scene, camera);
  }
  animate();
});