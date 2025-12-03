// --- Data Constants ---
const PRODUCTS = [
  {
    id: '1',
    slug: 'heavy-duty-cable-lugs',
    name: 'Heavy Duty Cable Lugs',
    category: 'Cable Lugs',
    description: 'High-conductivity copper lugs designed for extreme environmental conditions and high-voltage applications.',
    features: ['99.9% Pure Copper', 'Tin Plated for Corrosion Resistance', 'Heavy Wall Thickness'],
    image: 'assets/images/Assortment of Cable Lugs and Connectors.png', 
    specs: [
      { label: 'Material', value: 'E-Copper' },
      { label: 'Finish', value: 'Electro-Tinned' },
      { label: 'Voltage Rating', value: 'Up to 33kV' },
      { label: 'Standards', value: 'DIN 46235, IEC 61238' }
    ]
  },
  {
    id: '2',
    slug: 'brass-cable-glands',
    name: 'Industrial Cable Glands',
    category: 'Cable Glands',
    description: 'Precision-machined brass glands providing IP68 protection for industrial cabling systems.',
    features: ['IP68 Rated', 'Double Compression', 'Wide Clamping Range'],
    image: 'assets/images/Cable Glands in Precise Detail.png', 
    specs: [
      { label: 'Material', value: 'Brass (Nickel Plated)' },
      { label: 'IP Rating', value: 'IP68' },
      { label: 'Temp Range', value: '-40°C to +100°C' },
      { label: 'Thread Type', value: 'Metric / PG / NPT' }
    ]
  },
  {
    id: '3',
    slug: 'copper-ferrules',
    name: 'Industrial Terminals & Ferrules',
    category: 'Terminals',
    description: 'High-quality end sleeves ensuring perfect electrical connections and preventing wire strand fraying.',
    features: ['Easy Entry Insulation', 'High Conductivity', 'Color Coded Sizes'],
    image: 'assets/images/Metal Ferrules in Various Sizes.png', 
    specs: [
      { label: 'Material', value: 'Copper Tube' },
      { label: 'Insulation', value: 'Nylon / PP' },
      { label: 'Plating', value: 'Tin' },
      { label: 'Range', value: '0.5mm² to 50mm²' }
    ]
  },
  {
    id: '4',
    slug: 'bi-metallic-connectors',
    name: 'Bi-Metallic Connectors',
    category: 'Connectors',
    description: 'Friction-welded connectors for joining aluminum and copper conductors securely.',
    features: ['Friction Welded', 'Prevents Galvanic Corrosion', 'Prefilled with Compound'],
    image: 'assets/images/Bimetalliuc connectors.png', 
    specs: [
      { label: 'Barrel Material', value: 'Aluminum 99.5%' },
      { label: 'Palm Material', value: 'Copper 99.9%' },
      { label: 'Technology', value: 'Friction Welding' },
    ]
  },
  {
    id: '5',
    slug: 'custom-machined-terminals',
    name: 'Custom Machined Terminals',
    category: 'Custom Parts',
    description: 'Bespoke electrical components machined to exact customer specifications.',
    features: ['CNC Precision', 'Custom Alloys', 'Small to Large Batch'],
    image: 'assets/images/Precision Engineered Metal Components.png', 
    specs: [
      { label: 'Tolerance', value: '±0.01mm' },
      { label: 'Capacity', value: '5mm to 150mm Dia' },
      { label: 'Finishing', value: 'Silver/Tin/Nickel' },
    ]
  },
  {
    id: '6',
    slug: 'earthing-accessories',
    name: 'Other Accessories',
    category: 'Earthing',
    description: 'Comprehensive range of earthing clamps, rods, and bonds for safety systems.',
    features: ['High Tensile Strength', 'Corrosion Resistant', 'Long Life'],
    // FIX APPLIED: Changed path to use forward slashes (/)
    image: 'assets/images/Other Accessories.png', 
    specs: [
      { label: 'Material', value: 'Copper / Brass / Gunmetal' },
      { label: 'Standard', value: 'BS 7430' },
    ]
  }
];

// --- State Management ---
const state = {
  isDarkMode: localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches),
};

// --- Theme Toggle ---
function initTheme() {
  const html = document.documentElement;
  const toggleBtns = document.querySelectorAll('.theme-toggle');
  
  function applyTheme() {
    if (state.isDarkMode) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    updateIcons();
  }

  function updateIcons() {
    toggleBtns.forEach(btn => {
      const sunIcon = btn.querySelector('.icon-sun');
      const moonIcon = btn.querySelector('.icon-moon');
      if (sunIcon && moonIcon) {
        if (state.isDarkMode) {
          sunIcon.classList.remove('hidden');
          moonIcon.classList.add('hidden');
        } else {
          sunIcon.classList.add('hidden');
          moonIcon.classList.remove('hidden');
        }
      }
    });
  }

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      state.isDarkMode = !state.isDarkMode;
      applyTheme();
    });
  });

  applyTheme();
}

// --- Mobile Menu ---
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');

  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !isExpanded);
    
    if (!isExpanded) {
      menu.classList.remove('scale-y-0', 'opacity-0', 'invisible');
      menu.classList.add('scale-y-100', 'opacity-100', 'visible');
      openIcon.classList.add('hidden');
      closeIcon.classList.remove('hidden');
    } else {
      menu.classList.add('scale-y-0', 'opacity-0', 'invisible');
      menu.classList.remove('scale-y-100', 'opacity-100', 'visible');
      openIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    }
  });
}

// --- Modals ---
function initModals() {
  const quoteBtns = document.querySelectorAll('.open-quote-modal');
  const distributorBtns = document.querySelectorAll('.open-distributor-modal');
  const quoteModal = document.getElementById('quote-modal');
  const distributorModal = document.getElementById('distributor-modal');
  const closeBtns = document.querySelectorAll('.close-modal');

  function openModal(modal) {
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
        const content = modal.querySelector('div[class*="transform"]');
        if(content) content.classList.add('scale-100', 'opacity-100');
    }, 10);
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  quoteBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(quoteModal);
  }));

  distributorBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(distributorModal);
  }));

  closeBtns.forEach(btn => btn.addEventListener('click', () => {
    closeModal(btn.closest('.modal-overlay'));
  }));

  [quoteModal, distributorModal].forEach(modal => {
    if(modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal(modal);
        });
    }
  });
}

// --- Navbar Scroll Effect ---
function initNavbarScroll() {
  const navbar = document.querySelector('nav');
  if (!navbar) return;

  // Transparent header allowed on these pages only
  const transparentPages = ['page-home', 'page-contact', 'page-products', 'page-about', 'page-careers', 'page-detail'];
  const bodyClass = document.body.className;
  const supportsTransparency = transparentPages.some(cls => bodyClass.includes(cls));

  function updateNav() {
    if (window.scrollY > 20 || !supportsTransparency) {
      navbar.classList.add('bg-white/95', 'dark:bg-navy-950/95', 'backdrop-blur-md', 'shadow-sm', 'py-3');
      navbar.classList.remove('bg-transparent', 'py-5');
      
      document.querySelectorAll('.nav-link').forEach(link => {
        if(!link.classList.contains('active-link')) {
            link.classList.remove('text-slate-100');
            link.classList.add('text-slate-700', 'dark:text-slate-200');
        }
      });
      document.querySelector('.brand-text')?.classList.remove('text-white');
      document.querySelector('.brand-text')?.classList.add('text-navy-900', 'dark:text-white');
      
      // Theme toggle color fix
      const themeToggles = document.querySelectorAll('.theme-toggle');
      themeToggles.forEach(t => t.classList.remove('text-white'));
      themeToggles.forEach(t => t.classList.add('text-slate-700', 'dark:text-slate-200'));

    } else {
      navbar.classList.remove('bg-white/95', 'dark:bg-navy-950/95', 'backdrop-blur-md', 'shadow-sm', 'py-3');
      navbar.classList.add('bg-transparent', 'py-5');

      document.querySelectorAll('.nav-link').forEach(link => {
         if(!link.classList.contains('active-link')) {
            link.classList.add('text-slate-100');
            link.classList.remove('text-slate-700', 'dark:text-slate-200');
         }
      });
      document.querySelector('.brand-text')?.classList.add('text-white');
      document.querySelector('.brand-text')?.classList.remove('text-navy-900', 'dark:text-white');
      
      // Theme toggle color fix
      const themeToggles = document.querySelectorAll('.theme-toggle');
      themeToggles.forEach(t => t.classList.add('text-white'));
      themeToggles.forEach(t => t.classList.remove('text-slate-700', 'dark:text-slate-200'));
    }
  }

  window.addEventListener('scroll', updateNav);
  updateNav();
}

// --- Product Detail Logic ---
function initProductDetail() {
    if (!document.body.classList.contains('page-detail')) return;

    // Get slug from URL query param ?slug=
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const product = PRODUCTS.find(p => p.slug === slug);

    if (!product) {
        document.getElementById('detail-content').innerHTML = `
            <div class="text-center py-20">
                <h1 class="text-3xl font-bold text-navy-900 dark:text-white">Product Not Found</h1>
                <a href="products.html" class="text-copper-600 hover:underline mt-4 block">Return to Catalog</a>
            </div>`;
        return;
    }

    // Populate Data
    document.title = `${product.name} | Future Vidhut Tech`;
    document.getElementById('prod-name').textContent = product.name;
    document.getElementById('prod-cat').textContent = product.category;
    document.getElementById('prod-desc').textContent = product.description;
    document.getElementById('breadcrumb-name').textContent = product.name;
    
    // Images
    const mainImg = document.getElementById('prod-image');
    if(mainImg) mainImg.src = product.image;
    
    // Features
    const featuresList = document.getElementById('prod-features');
    if (featuresList) {
        featuresList.innerHTML = product.features.map(f => `
            <li class="flex items-center text-slate-600 dark:text-slate-300">
                <svg class="text-teal-600 dark:text-teal-500 w-5 h-5 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                ${f}
            </li>
        `).join('');
    }

    // Specs
    const specsList = document.getElementById('prod-specs');
    if (specsList) {
        specsList.innerHTML = product.specs.map(s => `
            <div>
                <dt class="text-sm text-slate-500 dark:text-slate-400">${s.label}</dt>
                <dd class="font-medium text-navy-900 dark:text-white">${s.value}</dd>
            </div>
        `).join('');
    }
}


// --- Carousel (Home Page) ---
function initCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slide-dot');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const badge = document.getElementById('hero-badge');
  const title = document.getElementById('hero-title');
  const subtitle = document.getElementById('hero-subtitle');

  if (slides.length === 0) return;

  let currentSlide = 0;
  let interval;

  const content = [
    {
      badge: "ISO 9001:2015 Certified",
      title: "Precision Connections for Power",
      subtitle: "High-performance electrical lugs, cable glands, and custom terminals engineered for reliability."
    },
    {
      badge: "World-Class Manufacturing",
      title: "Global Export Standards",
      subtitle: "Trusted by industries across 30+ countries. Fully compliant with IEC, DIN, and UL standards."
    }
,
    {
      badge: "Tailored to Spec",
      title: "Custom Engineering Solutions",
      subtitle: "From concept to production, we machine bespoke components for your specific infrastructure needs."
    }
  ];

  function showSlide(index) {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.remove('opacity-0', 'z-0');
        slide.classList.add('opacity-100', 'z-10');
      } else {
        slide.classList.remove('opacity-100', 'z-10');
        slide.classList.add('opacity-0', 'z-0');
      }
    });

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.remove('w-4', 'bg-white/30');
        dot.classList.add('w-12', 'bg-copper-500');
      } else {
        dot.classList.remove('w-12', 'bg-copper-500');
        dot.classList.add('w-4', 'bg-white/30');
      }
    });

    if (title) {
        title.innerText = content[index].title;
        subtitle.innerText = content[index].subtitle;
        badge.innerText = content[index].badge;
    }
  }

  function next() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  function prev() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  if (nextBtn) nextBtn.addEventListener('click', next);
  if (prevBtn) prevBtn.addEventListener('click', prev);
  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    currentSlide = i;
    showSlide(currentSlide);
  }));

  interval = setInterval(next, 5000);
}

// --- Testimonials Slider ---
function initTestimonials() {
  const container = document.getElementById('testimonial-container');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const dotsContainer = document.getElementById('testimonial-dots');
  
  const testimonials = [
    {
      quote: "Future Vidhut Tech delivers consistency that is hard to find. Their cable lugs have performed flawlessly in our high-voltage installations.",
      name: "John Anderson",
      role: "Procurement Manager",
      company: "Global Power Systems - USA"
    },
    {
      quote: "The custom machined terminals for our signaling project were delivered ahead of schedule and within micron-level tolerances.",
      name: "Michael Chen",
      role: "Project Engineer",
      company: "Metro Rail Corp - Singapore"
    },
    {
      quote: "We appreciate their transparency in quality testing. The documentation provided with every batch makes our incoming inspection a breeze.",
      name: "Priya Sharma",
      role: "Quality Lead",
      company: "HelioGrid Solar – UAE"
    },
    {
        quote: "We have distributed Future Vidhut Tech components for 5 years. The zero-defect rate and consistent packaging make them our top-selling brand.",
        name: "Robert Fox",
        role: "Supply Chain Director",
        company: "VoltGrid Distribution - Germany"
    },
    {
        quote: "Their bi-metallic connectors solved a critical corrosion issue we faced in our offshore turbines. Excellent engineering support.",
        name: "Elena Rodriguez",
        role: "Site Manager",
        company: "WindFarm Solutions - Spain"
    },
    {
        quote: "Fastest lead times for custom brass glands in the region. They handled our urgent requirements for the airport expansion project perfectly.",
        name: "Aniket Patil",
        role: "Technical Head",
        company: "RailTech Automation – Maharashtra, India"
    }
  ];

  if (!container) return;

  let currentIndex = 0;

  function renderTestimonial(index) {
    const data = testimonials[index];
    container.innerHTML = `
      <div class="max-w-3xl mx-auto text-center animate-fade-in">
        <div class="flex justify-center mb-8">
          <div class="bg-copper-50 dark:bg-copper-900/20 p-4 rounded-full">
             <svg class="w-8 h-8 text-copper-600 dark:text-copper-500" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.896 14.321 15.923 14.932 15.084C15.541 14.245 16.321 13.528 17.271 12.936C15.707 12.78 14.926 12.029 14.926 10.682C14.926 9.497 15.286 8.529 16.006 7.778C16.73 7.023 17.702 6.645 18.922 6.645C19.962 6.645 20.812 7.016 21.472 7.758C22.132 8.5 22.462 9.456 22.462 10.626C22.462 12.31 21.905 13.847 20.791 15.237C19.681 16.623 17.817 18.544 15.2 21L14.017 21ZM5.01701 21L5.01701 18C5.01701 16.896 5.32101 15.923 5.93201 15.084C6.54101 14.245 7.32101 13.528 8.27101 12.936C6.70701 12.78 5.92601 12.029 5.92601 10.682C5.92601 9.497 6.28601 8.529 7.00601 7.778C7.73001 7.023 8.70201 6.645 9.92201 6.645C10.962 6.645 11.812 7.016 12.472 7.758C13.132 8.5 13.462 9.456 13.462 10.626C13.462 12.31 12.905 13.847 11.791 15.237C10.681 16.623 8.81701 18.544 6.20001 21L5.01701 21Z"></path></svg>
          </div>
        </div>
        <blockquote class="text-xl md:text-2xl font-medium text-navy-900 dark:text-slate-200 leading-relaxed mb-10">
          "${data.quote}"
        </blockquote>
        <div class="flex flex-col items-center">
           <div class="font-bold text-xl text-navy-900 dark:text-white mb-1">${data.name}</div>
           <div class="text-slate-500 dark:text-slate-400 font-medium">${data.role}</div>
           <div class="text-copper-600 dark:text-copper-500 text-sm font-bold uppercase tracking-wider mt-2">${data.company}</div>
        </div>
      </div>
    `;

    dotsContainer.innerHTML = testimonials.map((_, i) => `
      <button class="h-2 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-copper-600' : 'w-2 bg-slate-300 dark:bg-navy-700 hover:bg-slate-400'}" data-index="${i}"></button>
    `).join('');
    
    dotsContainer.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            renderTestimonial(parseInt(btn.dataset.index));
            currentIndex = parseInt(btn.dataset.index);
        });
    });
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(currentIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    renderTestimonial(currentIndex);
  });

  renderTestimonial(0);
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initModals();
  initNavbarScroll();
  initCarousel();
  initTestimonials();
  initProductDetail();
});