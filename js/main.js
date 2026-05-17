/* ============================================
   SMOOTH SCROLL
   Used by nav links and hero buttons
   ============================================ */

function smoothScroll(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}


/* ============================================
   TOAST NOTIFICATION
   Shows a temporary message at the bottom
   ============================================ */

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}


/* ============================================
   HIGHLIGHT ACTIVE NAV LINK ON SCROLL
   Watches which section is visible and
   bolds the matching nav link automatically
   ============================================ */

const sections = document.querySelectorAll('section, .skills-section');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const activeLink = document.querySelector(
          `.nav-links a[onclick="smoothScroll('${entry.target.id}')"]`
        );
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => observer.observe(section));

/* ============================================
   NEURAL NETWORK / DATA NODES THEME
   ============================================ */

const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');
let width, height;

// Handle canvas resizing
function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Track mouse position (place it off-screen initially)
const mouse = { x: -1000, y: -1000 };
window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
// Remove mouse influence when it leaves the window
window.addEventListener('mouseout', () => {
  mouse.x = -1000;
  mouse.y = -1000;
});

// 1. Generate Data Nodes
const nodes = [];
const nodeCount = 120; // Adjust for more/less density

for (let i = 0; i < nodeCount; i++) {
  nodes.push({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 1.2, // Velocity X
    vy: (Math.random() - 0.5) * 1.2, // Velocity Y
    radius: Math.random() * 2 + 1
  });
}

// 2. Animation Loop
function animateNetwork() {
  // Clear the canvas on each frame
  ctx.clearRect(0, 0, width, height);

  // Treat the mouse as just another node to draw connections to it
  const mouseNode = { x: mouse.x, y: mouse.y };
  const allNodes = [...nodes, mouseNode];

  // Move and draw nodes
  nodes.forEach(node => {
    node.x += node.vx;
    node.y += node.vy;

    // Bounce off walls smoothly
    if (node.x < 0 || node.x > width) node.vx *= -1;
    if (node.y < 0 || node.y > height) node.vy *= -1;

    // Draw the node dot
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(102, 252, 241, 0.8)'; // Using your sci-fi cyan accent
    ctx.fill();
  });

  // 3. Draw connections (The Neural Network effect)
  for (let i = 0; i < allNodes.length; i++) {
    for (let j = i + 1; j < allNodes.length; j++) {
      const dx = allNodes[i].x - allNodes[j].x;
      const dy = allNodes[i].y - allNodes[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // If nodes are close enough, draw a line between them
      if (distance < 130) {
        ctx.beginPath();
        ctx.moveTo(allNodes[i].x, allNodes[i].y);
        ctx.lineTo(allNodes[j].x, allNodes[j].y);
        
        // Line fades out the further apart the nodes get
        const opacity = 1 - (distance / 130);
        ctx.strokeStyle = `rgba(102, 252, 241, ${opacity * 0.4})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateNetwork);
}

// Start the animation
animateNetwork();