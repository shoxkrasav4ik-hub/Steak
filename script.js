/* =========================================================
   MEAT$FIRE — CORE APPLICATION LOGIC (MENU, CART, OFFERS)
   ========================================================= */

(function () {
  'use strict';

  const STORAGE_KEY = 'meatfire_cart_v1';

  const SAUCES = [
    'BBQ Sauce',
    'Garlic Sauce',
    'Pepper Sauce',
    'Mushroom Sauce',
    'Spicy Sauce'
  ];

  const DONENESS_LEVELS = [
    'Rare',
    'Medium Rare',
    'Medium',
    'Medium Well',
    'Well Done'
  ];

  // Size multipliers relative to base (Medium) price
  const SIZE_CONFIG = {
    Small: { label: 'Small (220g)', multiplier: 0.82 },
    Medium: { label: 'Medium (320g)', multiplier: 1.0 },
    Large: { label: 'Large (450g)', multiplier: 1.28 }
  };

  // 10 Distinct Steaks — Each has its own verified image & details
  const STEAKS = [
    {
      id: 'ribeye-steak',
      name: 'Ribeye Steak',
      cutBadge: 'MARBLED CLASSIC',
      basePrice: 28.0,
      rating: 4.9,
      reviews: 318,
      description: 'Boy marmar tolalari va kuchli olovli qobiqqa ega shirali klassik ribeye.',
      image: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTQSiP1vSsp4EAPMkFgfz_sPMlwTnE6RnUGe3vDRfd6pIThY-hPVClGDvoR2GWx1tn_Bv0J3VcUJh4NlIo',
      featured: true
    },
    {
      id: 'tomahawk-steak',
      name: 'Tomahawk Steak',
      cutBadge: 'GIANT BONE-IN',
      basePrice: 46.0,
      rating: 5.0,
      reviews: 204,
      description: 'Uzun suyagi bilan tutunli cho‘g‘da pishiriladigan haqiqiy qirollik tomahawk kesimi.',
      image: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcROSc-RqNWUObkQTzWZidbkrhcnqdQ88rYwIBAwjXdp0BD6awqs0CSWV_dqt6Q7mVcrCjy5bSRvDZJg-Lg',
      featured: true
    },
    {
      id: 't-bone-steak',
      name: 'T-Bone Steak',
      cutBadge: 'DUAL CUT',
      basePrice: 34.0,
      rating: 4.8,
      reviews: 176,
      description: 'T-shaklidagi suyakning ikki tomonida Strip va Tenderloin uyg‘unligi.',
      image: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSqOs76JSj5Lc7ll06pYQqB64YTr05Tae_tIdQLSkV6ctR1fM8tBAQUdzwjbHpucwufpFvOUxYDnoCYtxg',
      featured: false
    },
    {
      id: 'ny-strip-steak',
      name: 'New York Strip Steak',
      cutBadge: 'BOLD CHAR',
      basePrice: 31.0,
      rating: 4.8,
      reviews: 245,
      description: 'Zich tuzilish, boy go‘sht ta’mi va qarsildoq olovli tashqi qatlam.',
      image: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQNo-AIorm6HainVcEzGT5j5jHUU3a1diJQ29jOizbG-e5jivIBTri0IkW9TalkXpzzP2cPqcX2QKcPHGk',
      featured: true
    },
    {
      id: 'filet-mignon',
      name: 'Filet Mignon',
      cutBadge: 'ULTRA TENDER',
      basePrice: 38.0,
      rating: 4.9,
      reviews: 289,
      description: 'Eng yumshoq va nozik markaziy kesim, erigan sariyog‘ va o‘tlar bilan.',
      image: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQnYCmpsAnS5mTEjNbYqdlCt0o-LBgefOeiWblrME5nCT1O8inesqjj2POvbrLGJhuxlgo4rBZC1DOw-pE',
      featured: true
    },
    {
      id: 'porterhouse-steak',
      name: 'Porterhouse Steak',
      cutBadge: 'STEAKHOUSE KING',
      basePrice: 42.0,
      rating: 4.9,
      reviews: 162,
      description: 'Katta hajmli Tenderloin qismiga ega bo‘lgan hashamatli T-Bone varianti.',
      image: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTyM-ES5LoOiWWlIv6b29RLMFspwvhkbF0hoVSXD48_cUnIeLW9lrvnlDX28Izh4i9bKVdcOO5eGx1ART4',
      featured: false
    },
    {
      id: 'sirloin-steak',
      name: 'Sirloin Steak',
      cutBadge: 'RICH FLAVOR',
      basePrice: 24.0,
      rating: 4.7,
      reviews: 193,
      description: 'Tabiiy ziravorlar va olovda pishirilgan, har kungi mukammal tanlov.',
      image: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQrrMAw9iU902Zfxd-IbmeUKEpDdx9sXGphZ1jGliBtzvxuALdloLxkF_vFsh5t2ZBlZiBCwPb-q5rB4M4',
      featured: false
    },
    {
      id: 'wagyu-steak',
      name: 'Wagyu Steak',
      cutBadge: 'LUXURY MARBLE',
      basePrice: 58.0,
      rating: 5.0,
      reviews: 412,
      description: 'Yuqori marmar darajali Wagyu go‘shti — og‘izda eriydigan betakror ta’m.',
      image: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTuotbMVjBNgM6k3UKZ_6p3b2t_YdnJdYqHD0Ml4VXmDa5Di_W-rGHZwlAlCHw21ICLQzC2avSC5s1IJOM',
      featured: true
    },
    {
      id: 'beef-tenderloin',
      name: 'Beef Tenderloin',
      cutBadge: 'PURE & LEAN',
      basePrice: 35.0,
      rating: 4.8,
      reviews: 154,
      description: 'Yog‘siz va nihoyatda mayin kesim, aromatik ko‘katlar hamda sous bilan.',
      image: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcS857cSr9-HQw1WLjqlR2RLHpCsotgQFfwCBGFYDiKnXm7JhkOWzowF2qiNto6oa4m7s2JuI4pByJ4Q1lw',
      featured: false
    },
    {
      id: 'cowboy-steak',
      name: 'Cowboy Steak',
      cutBadge: 'SMOKY BONE-IN',
      basePrice: 39.0,
      rating: 4.9,
      reviews: 227,
      description: 'Qisqa suyakli qalin Ribeye kesimi — ochiq olovda qovurilgan haqiqiy klassika.',
      image: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSPOZx8OCL9vb_5APxpFDm0T4fxk0-bAkUUSq0Z7gNxRpBSgCd3OnMoWcUSpW4wtqmz8Qf--prpbOwrC60',
      featured: false
    }
  ];

  const SPECIAL_OFFERS = [
    {
      id: 'offer-fire-combo',
      title: 'Fire Combo',
      badge: 'POPULAR DUO',
      price: 54.0,
      description: '1x Ribeye Steak (Medium) + 1x New York Strip Steak + 2x French Fries, 2x tanlangan sous, ko‘kat va limon garniri.',
      size: 'Medium',
      doneness: 'Medium Rare',
      sauce: 'BBQ Sauce',
      image: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQZyh6VoPw079-lhpcZPsb4TxjSYvjKLZk9qIPdiaHlgVMAYfaCnfupCVu4Vbn9n8SyiWnrGAJMfdGco7I'
    },
    {
      id: 'offer-ultimate-box',
      title: 'Ultimate Steak Box',
      badge: 'CHEF PICK',
      price: 79.0,
      description: '1x Filet Mignon + 1x Wagyu Steak + katta porsiya French Fries, 3 xil sous, yangi ko‘katlar va limon.',
      size: 'Large',
      doneness: 'Medium Rare',
      sauce: 'Pepper Sauce',
      image: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcROSc-RqNWUObkQTzWZidbkrhcnqdQ88rYwIBAwjXdp0BD6awqs0CSWV_dqt6Q7mVcrCjy5bSRvDZJg-Lg'
    },
    {
      id: 'offer-family-feast',
      title: 'Family Steak Feast',
      badge: '4+ PERSONS',
      price: 118.0,
      description: '1x Tomahawk Steak + 1x T-Bone + 1x Sirloin + 4x French Fries, barcha 5 sous, ko‘katlar va limon garniri.',
      size: 'Large',
      doneness: 'Medium',
      sauce: 'Mushroom Sauce',
      image: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSPOZx8OCL9vb_5APxpFDm0T4fxk0-bAkUUSq0Z7gNxRpBSgCd3OnMoWcUSpW4wtqmz8Qf--prpbOwrC60'
    }
  ];

  // Track selected options per steak card
  const cardSelections = {};
  STEAKS.forEach((steak) => {
    cardSelections[steak.id] = {
      size: 'Medium',
      doneness: 'Medium Rare',
      sauce: 'BBQ Sauce'
    };
  });

  let cart = loadCart();

  function formatPrice(amount) {
    return `$${Number(amount).toFixed(2)}`;
  }

  function calculateSteakPrice(basePrice, size) {
    const mult = SIZE_CONFIG[size] ? SIZE_CONFIG[size].multiplier : 1.0;
    return Number((basePrice * mult).toFixed(2));
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function showToast(message) {
    const toastEl = document.getElementById('mfToast');
    const msgEl = document.getElementById('mfToastMessage');
    if (!toastEl || !msgEl || typeof bootstrap === 'undefined') return;
    msgEl.textContent = message;
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2400 });
    toast.show();
  }

  function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating - fullStars >= 0.3;
    let html = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        html += '<i class="bi bi-star-fill"></i>';
      } else if (i === fullStars + 1 && hasHalf) {
        html += '<i class="bi bi-star-half"></i>';
      } else {
        html += '<i class="bi bi-star"></i>';
      }
    }
    return html;
  }

  function renderFeaturedCarousel() {
    const container = $('#signatureSteakCarousel');
    if (!container.length) return;

    const featuredSteaks = STEAKS.filter((s) => s.featured);
    const itemsHtml = featuredSteaks
      .map(
        (steak) => `
        <div class="carousel-steak-card">
          <div class="carousel-img-box">
            <img src="${steak.image}" alt="${steak.name}" loading="lazy" />
            <span class="steak-cut-badge">${steak.cutBadge}</span>
          </div>
          <div class="carousel-body">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <h3 class="h6 mb-0 text-white fw-bold">${steak.name}</h3>
              <span class="carousel-price">${formatPrice(steak.basePrice)}</span>
            </div>
            <p class="small text-secondary mb-3">${steak.description}</p>
            <a href="#steak-card-${steak.id}" class="btn btn-sm mf-btn-outline w-100">Tanlash va Buyurtma</a>
          </div>
        </div>
      `
      )
      .join('');

    container.html(itemsHtml);

    if (typeof $.fn.owlCarousel === 'function') {
      container.owlCarousel({
        loop: true,
        margin: 20,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4200,
        autoplayHoverPause: true,
        navText: [
          '<i class="bi bi-chevron-left"></i>',
          '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
          0: { items: 1 },
          576: { items: 2 },
          992: { items: 3 }
        }
      });
    }
  }

  function renderSteakMenu() {
    const grid = document.getElementById('steakMenuGrid');
    if (!grid) return;

    grid.innerHTML = STEAKS.map((steak) => {
      const sel = cardSelections[steak.id];
      const currentPrice = calculateSteakPrice(steak.basePrice, sel.size);

      const sizeButtons = ['Small', 'Medium', 'Large']
        .map(
          (sz) => `
          <button
            type="button"
            class="size-option-btn ${sel.size === sz ? 'active' : ''}"
            data-steak-id="${steak.id}"
            data-size="${sz}"
          >
            ${sz}
          </button>
        `
        )
        .join('');

      const donenessOptions = DONENESS_LEVELS.map(
        (lvl) => `<option value="${lvl}" ${sel.doneness === lvl ? 'selected' : ''}>${lvl}</option>`
      ).join('');

      const sauceOptions = SAUCES.map(
        (sc) => `<option value="${sc}" ${sel.sauce === sc ? 'selected' : ''}>${sc}</option>`
      ).join('');

      return `
        <div id="steak-card-${steak.id}" class="col-md-6 col-xl-4 reveal-item">
          <article class="steak-card" data-id="${steak.id}">
            <div class="steak-img-wrapper">
              <img src="${steak.image}" alt="${steak.name}" loading="lazy" />
              <span class="steak-cut-badge">${steak.cutBadge}</span>
              <span class="steak-price-pill" id="price-${steak.id}">${formatPrice(currentPrice)}</span>
            </div>

            <div class="steak-card-body">
              <div class="steak-title-row">
                <h3 class="steak-name">${steak.name}</h3>
                <div class="steak-rating" title="${steak.reviews} baho">
                  ${renderStars(steak.rating)}
                  <span class="ms-1">${steak.rating.toFixed(1)}</span>
                </div>
              </div>

              <p class="steak-desc">${steak.description}</p>

              <div class="steak-set-mini">
                <i class="bi bi-check2-circle text-flame me-1"></i>
                Set: French Fries, Sous, Ko‘katlar, Limon garniri
              </div>

              <span class="option-group-label">O‘lcham (Size)</span>
              <div class="size-selector" role="group" aria-label="${steak.name} o'lchami">
                ${sizeButtons}
              </div>

              <div class="row g-2 mb-3">
                <div class="col-6">
                  <label for="doneness-${steak.id}" class="option-group-label">Doneness</label>
                  <select id="doneness-${steak.id}" class="form-select mf-select doneness-select" data-steak-id="${steak.id}">
                    ${donenessOptions}
                  </select>
                </div>
                <div class="col-6">
                  <label for="sauce-${steak.id}" class="option-group-label">Sous (Sauce)</label>
                  <select id="sauce-${steak.id}" class="form-select mf-select sauce-select" data-steak-id="${steak.id}">
                    ${sauceOptions}
                  </select>
                </div>
              </div>

              <button
                type="button"
                class="btn mf-btn-primary add-to-cart-btn"
                data-steak-id="${steak.id}"
              >
                <i class="bi bi-bag-plus-fill me-2"></i>Add to Cart
              </button>
            </div>
          </article>
        </div>
      `;
    }).join('');
  }

  function renderSpecialOffers() {
    const grid = document.getElementById('specialOffersGrid');
    if (!grid) return;

    grid.innerHTML = SPECIAL_OFFERS.map(
      (offer) => `
        <div class="col-md-6 col-lg-4 reveal-item">
          <div class="offer-card">
            <div class="offer-img-box">
              <img src="${offer.image}" alt="${offer.title}" loading="lazy" />
              <span class="offer-tag">${offer.badge}</span>
            </div>
            <div class="offer-body">
              <h3 class="offer-title mb-2">${offer.title}</h3>
              <p class="offer-items">${offer.description}</p>
              <div class="offer-price-row">
                <span class="offer-price">${formatPrice(offer.price)}</span>
                <button
                  type="button"
                  class="btn mf-btn-primary order-offer-btn"
                  data-offer-id="${offer.id}"
                >
                  <i class="bi bi-fire me-1"></i>Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      `
    ).join('');
  }

  function updateSteakCardPrice(steakId) {
    const steak = STEAKS.find((s) => s.id === steakId);
    const sel = cardSelections[steakId];
    if (!steak || !sel) return;

    const price = calculateSteakPrice(steak.basePrice, sel.size);
    const priceEl = document.getElementById(`price-${steakId}`);
    if (priceEl) {
      priceEl.textContent = formatPrice(price);
    }
  }

  function addToCart(item) {
    const existingIndex = cart.findIndex(
      (c) =>
        c.id === item.id &&
        c.size === item.size &&
        c.doneness === item.doneness &&
        c.sauce === item.sauce
    );

    if (existingIndex > -1) {
      cart[existingIndex].qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }

    saveCart();
    renderCart();
    showToast(`${item.name} (${item.size}, ${item.sauce}) savatchaga qo‘shildi!`);
  }

  function changeItemQty(index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(index) {
    if (!cart[index]) return;
    cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function clearCart() {
    cart = [];
    saveCart();
    renderCart();
  }

  function getTotalCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getTotalPrice() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function renderCart() {
    const badge = document.getElementById('cartCountBadge');
    const container = document.getElementById('cartItemsContainer');
    const totalPriceEl = document.getElementById('cartTotalPrice');
    const modalTotalEl = document.getElementById('modalTotalPrice');

    const totalCount = getTotalCount();
    const totalPrice = getTotalPrice();

    if (badge) {
      badge.textContent = String(totalCount);
    }
    if (totalPriceEl) {
      totalPriceEl.textContent = formatPrice(totalPrice);
    }
    if (modalTotalEl) {
      modalTotalEl.textContent = formatPrice(totalPrice);
    }

    if (!container) return;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5">
          <i class="bi bi-bag-x fs-1 text-secondary d-block mb-3"></i>
          <h6 class="text-white fw-bold">Savatchangiz bo‘sh</h6>
          <p class="small text-secondary mb-3">10 xil steak yoki maxsus setlardan birini tanlang.</p>
          <a href="#steaks" class="btn btn-sm mf-btn-outline" data-bs-dismiss="offcanvas">Menyuga o‘tish</a>
        </div>
      `;
      return;
    }

    container.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item-card">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <div>
              <div class="cart-item-title">${item.name}</div>
              <div class="cart-item-meta">
                O‘lcham: <strong>${item.size}</strong> • Pishirish: <strong>${item.doneness}</strong>
              </div>
              <div class="cart-item-sauce">
                <i class="bi bi-droplet-fill me-1"></i>Sous: ${item.sauce}
              </div>
              <div class="small text-secondary mt-1">Set: Fri, ko‘kat, limon</div>
            </div>
            <button
              type="button"
              class="btn btn-sm text-danger p-0 remove-cart-item"
              data-index="${idx}"
              aria-label="Mahsulotni o'chirish"
            >
              <i class="bi bi-trash3-fill"></i>
            </button>
          </div>

          <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-dark-subtle">
            <div class="d-inline-flex align-items-center gap-2">
              <button type="button" class="qty-btn qty-dec" data-index="${idx}" aria-label="Kamaytirish">−</button>
              <span class="fw-bold small px-1">${item.qty}</span>
              <button type="button" class="qty-btn qty-inc" data-index="${idx}" aria-label="Oshirish">+</button>
            </div>
            <span class="fw-bold text-flame">${formatPrice(item.price * item.qty)}</span>
          </div>
        </div>
      `
      )
      .join('');
  }

  function bindEvents() {
    // Size selection on steak cards
    document.addEventListener('click', (e) => {
      const sizeBtn = e.target.closest('.size-option-btn');
      if (sizeBtn) {
        const steakId = sizeBtn.getAttribute('data-steak-id');
        const size = sizeBtn.getAttribute('data-size');
        if (!steakId || !size || !cardSelections[steakId]) return;

        cardSelections[steakId].size = size;
        const parentGroup = sizeBtn.parentElement;
        parentGroup.querySelectorAll('.size-option-btn').forEach((b) => b.classList.remove('active'));
        sizeBtn.classList.add('active');
        updateSteakCardPrice(steakId);
        return;
      }

      // Add steak to cart
      const addBtn = e.target.closest('.add-to-cart-btn');
      if (addBtn) {
        const steakId = addBtn.getAttribute('data-steak-id');
        const steak = STEAKS.find((s) => s.id === steakId);
        const sel = cardSelections[steakId];
        if (!steak || !sel) return;

        const donenessSelect = document.getElementById(`doneness-${steakId}`);
        const sauceSelect = document.getElementById(`sauce-${steakId}`);
        const doneness = donenessSelect ? donenessSelect.value : sel.doneness;
        const sauce = sauceSelect ? sauceSelect.value : sel.sauce;
        const unitPrice = calculateSteakPrice(steak.basePrice, sel.size);

        addToCart({
          id: steak.id,
          name: steak.name,
          size: sel.size,
          doneness,
          sauce,
          price: unitPrice
        });
        return;
      }

      // Order special offer
      const offerBtn = e.target.closest('.order-offer-btn');
      if (offerBtn) {
        const offerId = offerBtn.getAttribute('data-offer-id');
        const offer = SPECIAL_OFFERS.find((o) => o.id === offerId);
        if (!offer) return;

        addToCart({
          id: offer.id,
          name: offer.title,
          size: offer.size,
          doneness: offer.doneness,
          sauce: offer.sauce,
          price: offer.price
        });
        return;
      }

      // Cart quantity & delete buttons
      const incBtn = e.target.closest('.qty-inc');
      if (incBtn) {
        changeItemQty(Number(incBtn.getAttribute('data-index')), 1);
        return;
      }

      const decBtn = e.target.closest('.qty-dec');
      if (decBtn) {
        changeItemQty(Number(decBtn.getAttribute('data-index')), -1);
        return;
      }

      const delBtn = e.target.closest('.remove-cart-item');
      if (delBtn) {
        removeCartItem(Number(delBtn.getAttribute('data-index')));
        return;
      }
    });

    // Doneness & sauce changes
    document.addEventListener('change', (e) => {
      if (e.target.classList.contains('doneness-select')) {
        const id = e.target.getAttribute('data-steak-id');
        if (cardSelections[id]) cardSelections[id].doneness = e.target.value;
      }
      if (e.target.classList.contains('sauce-select')) {
        const id = e.target.getAttribute('data-steak-id');
        if (cardSelections[id]) cardSelections[id].sauce = e.target.value;
      }
    });

    // Clear cart button
    const clearBtn = document.getElementById('clearCartBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        clearCart();
        showToast('Savatcha tozalandi.');
      });
    }

    // Checkout button opens modal if cart has items
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
          showToast('Buyurtma berish uchun avval mahsulot qo‘shing!');
          return;
        }
        const offcanvasEl = document.getElementById('cartOffcanvas');
        if (offcanvasEl && typeof bootstrap !== 'undefined') {
          const ocInstance = bootstrap.Offcanvas.getInstance(offcanvasEl);
          if (ocInstance) ocInstance.hide();
        }
        const modalEl = document.getElementById('checkoutModal');
        if (modalEl && typeof bootstrap !== 'undefined') {
          const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
          modalInstance.show();
        }
      });
    }

    // Checkout form submit
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('customerName');
        const customerName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Mehmon';

        clearCart();
        checkoutForm.reset();

        const modalEl = document.getElementById('checkoutModal');
        if (modalEl && typeof bootstrap !== 'undefined') {
          const modalInstance = bootstrap.Modal.getInstance(modalEl);
          if (modalInstance) modalInstance.hide();
        }

        showToast(`Rahmat, ${customerName}! Buyurtmangiz olovga topshirildi.`);
      });
    }

    // Close mobile navbar when clicking a link
    $('.mf-nav-link').on('click', function () {
      const collapseEl = $('#navbarContent');
      if (collapseEl.hasClass('show')) {
        collapseEl.collapse('hide');
      }
    });

    // Dynamic footer year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderSteakMenu();
    renderSpecialOffers();
    renderFeaturedCarousel();
    renderCart();
    bindEvents();
  });
})();