// -------------------------------------------------------------------------
    // 1. CATALOG, SHOPS, CURRENCIES & INITIAL STATE
    // -------------------------------------------------------------------------
    const CATEGORIES = [
      { id: 'seating', name: 'Furniture & Seating', tagline: 'Sculptural chairs, benches, and architectural timber' },
      { id: 'ceramics', name: 'Ceramics & Tableware', tagline: 'Wheel-thrown stoneware, ash glazes, and dining vessels' },
      { id: 'lighting', name: 'Lighting & Lamps', tagline: 'Washi lanterns, spun brass sconces, and warm task lamps' },
      { id: 'textiles', name: 'Textiles & Rugs', tagline: 'Hand-loomed linen throws, wool rugs, and botanical dyes' },
      { id: 'jewelry', name: 'Jewelry & Objects', tagline: 'Recycled sterling silver, carved stone, and desk curios' },
      { id: 'art', name: 'Art & Editions', tagline: 'Archival giclée prints, mineral pigments, and framed studies' },
      { id: 'vintage', name: 'Vintage & Rare', tagline: 'Authenticated mid-century pieces and studio heirlooms' },
    ];

    const SHOPS = {
      soto: { id: 'soto', name: 'Soto Joinery', location: 'Kyoto & Portland', rating: 4.96, badge: 'Master Studio', replyTime: 'Replies within 2 hours' },
      kuro: { id: 'kuro', name: 'Kuro Kiln Studio', location: 'Mashiko & Seattle', rating: 4.94, badge: 'Star Maker', replyTime: 'Replies within 3 hours' },
      solis: { id: 'solis', name: 'Solis Atelier', location: 'Copenhagen & Lisbon', rating: 4.91, badge: 'Verified Atelier', replyTime: 'Replies same day' },
      marlowe: { id: 'marlowe', name: 'Marlowe Looms', location: 'Oaxaca & Vermont', rating: 4.95, badge: 'Star Maker', replyTime: 'Replies within 4 hours' },
    };

    const CURRENCY_CONFIG = {
      USD: { symbol: '$', rate: 1, code: 'USD', label: '$ US Dollar (USD)' },
      GBP: { symbol: '£', rate: 0.79, code: 'GBP', label: '£ British Pound (GBP)' },
      EUR: { symbol: '€', rate: 0.92, code: 'EUR', label: '€ Euro (EUR)' },
      LKR: { symbol: 'LKR ', rate: 292, code: 'LKR', label: 'LKR Sri Lankan Rupee (LKR)' },
      JPY: { symbol: '¥', rate: 152, code: 'JPY', label: '¥ Japanese Yen (JPY)' },
    };

    const PROMO_CODES = {
      ROOM26: { code: 'ROOM26', discountPercent: 15, label: '15% off with ROOM26' },
      WELCOME10: { code: 'WELCOME10', discountPercent: 10, label: '10% off with WELCOME10' },
      STUDIO20: { code: 'STUDIO20', discountPercent: 20, label: '20% off studio edit with STUDIO20' },
    };

    const CATEGORY_PHOTOS = {
      seating: [
        'images/fabric lounge chair.jpeg',
        'images/wooden entryway bench.jpeg',
        'images/stone coffee table.jpeg',
        'images/rattan dining chair .jpeg',
        'images/wooden sideboard.jpeg',
        'images/velvet two-seater sofa.jpeg',
        'images/metal bar stool.jpeg',
        'images/round side table.jpeg',
        'images/outdoor lounge chair.jpeg',
        'images/wooden nightstand.jpeg',
      ],
      ceramics: [

        'images/ceramic dinner plates.jpeg',
        'images/black ramen bowl.jpeg',
        'images/ceramic oil bottle.jpeg',
        'images/espresso cup & saucer.jpeg',
        'images/large serving platter.jpeg',
        'images/clay candle holders.jpeg',
        'images/pasta bowls.jpeg',
        'images/ceramic tea bowl.jpeg',
        'images/coffee pour over dripper.jpeg',
        'images/small flower vase.jpeg',
      ],
      lighting: [
       
        'images/glass mushroom lamp.jpeg',
        'images/paper floor lamp.jpeg',
        'images/brass arc floor lamp.jpeg',
        'images/ceramic bedside lamp .jpeg',
        'images/linear ceiling light.jpeg',
        'images/modern multi-bulb chandelier.jpeg',
        'images/cordless table lamp.jpeg',
        'images/rattan ceiling shade.jpeg',
        'images/stone wall light .jpeg',
        'images/chrome desk lamp.jpeg',

      ],
      textiles: [
       
        'images/moroccan wool rug.jpeg',
        'images/linen duvet cover set.jpeg',
        'images/chunky knit throw blanket.jpeg',
        'images/braided jute rug.jpeg',
        'images/checkerboard wool rug.jpeg',
        'images/velvet cushion cover.jpeg',
        'images/cotton bath towel set.jpeg',
        'images/printed cotton quilt.jpeg',
        'images/sheer linen curtains.jpeg',
        'images/patterned hallway runner rug.jpeg',
      ],
      jewelry: [
       
        'images/gold signet ring.jpeg',
        'images/pearl drop earrings.jpeg',
        'images/silver chain necklace.jpeg',
        'images/brass paperweight.jpeg',
        'images/wooden jewelry box.jpeg',
        'images/stone ring dish.jpeg',
        'images/tortoiseshell hair claw.jpeg',
        'images/gold snake chain necklace.jpeg',
        'images/brass desk calendar.jpeg',
        'images/marble magnifying glass.jpeg',
      ],
      art: [
     
        'images/botanical art print.jpeg',
        'images/geometric art print.jpeg',
        'images/textured white wall art.jpeg',
        'images/black & white street photo print.jpeg',
        'images/japanese landscape print.jpeg',
        'images/block print art poster.jpeg',
        'images/blue cutout art print.jpeg',
        'images/carved wood wall art.jpeg',
        'images/typography art poster.jpeg',
      ],
      vintage: [
        'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?auto=format&fit=crop&w=900&q=80',
        'images/1970s glass & chrome coffee table.jpeg',
        'images/1960s teak magazine rack.jpeg',
        'images/1950s brass sunburst wall clock.jpeg',
        'images/1968 first edition art book.jpeg',
        'images/1980s retro table lamp.jpeg',
        'images/vintage french copper pan.jpeg',
        'images/1970s orange mushroom lamp.jpeg',
        'images/antique carved wooden box.jpeg',
        'images/coloured glass vase.jpeg',
        'images/vintage polaroid camera.jpeg',
      
      ],
    };

    const EXACT_ITEMS = {
      seating: [
        ['Fabric Lounge Chair', 680, 'images/fabric lounge chair.jpeg'],
        ['Wooden Entryway Bench', 340, 'images/wooden entryway bench.jpeg'],
        ['Stone Coffee Table', 890, 'images/stone coffee table.jpeg'],
        ['Rattan Dining Chair', 260, 'images/rattan dining chair .jpeg'],
        ['Wooden Sideboard', 1250, 'images/wooden sideboard.jpeg'],
        ['Velvet Two-Seater Sofa', 1450, 'images/velvet two-seater sofa.jpeg'],
        ['Metal Bar Stool', 210, 'images/metal bar stool.jpeg'],
        ['Round Side Table', 310, 'images/round side table.jpeg'],
        ['Outdoor Lounge Chair', 540, 'images/outdoor lounge chair.jpeg'],
        ['Wooden Nightstand', 295, 'images/wooden nightstand.jpeg'],
      ],
      ceramics: [
        ['Ceramic Dinner Plates (Set of 4)', 96, 'images/ceramic dinner plates.jpeg'],
        ['Black Ramen Bowl', 42, 'images/black ramen bowl.jpeg'],
        ['Ceramic Oil Bottle', 38, 'images/ceramic oil bottle.jpeg'],
        ['Espresso Cup & Saucer', 28, 'images/espresso cup & saucer.jpeg'],
        ['Large Serving Platter', 74, 'images/large serving platter.jpeg'],
        ['Clay Candle Holders (Pair)', 46, 'images/clay candle holders.jpeg'],
        ['Pasta Bowls (Set of 2)', 64, 'images/pasta bowls.jpeg'],
        ['Ceramic Tea Bowl', 52, 'images/ceramic tea bowl.jpeg'],
        ['Coffee Pour-Over Dripper', 36, 'images/coffee pour over dripper.jpeg'],
        ['Small Flower Vase', 34, 'images/small flower vase.jpeg'],
      ],
      lighting: [
        ['Glass Mushroom Lamp', 165, 'images/glass mushroom lamp.jpeg'],
        ['Paper Floor Lamp', 140, 'images/paper floor lamp.jpeg'],
        ['Brass Arc Floor Lamp', 320, 'images/brass arc floor lamp.jpeg'],
        ['Ceramic Bedside Lamp', 185, 'images/ceramic bedside lamp .jpeg'],
        ['Linear Ceiling Light', 290, 'images/linear ceiling light.jpeg'],
        ['Modern Multi-Bulb Chandelier', 410, 'images/modern multi-bulb chandelier.jpeg'],
        ['Cordless Table Lamp', 95, 'images/cordless table lamp.jpeg'],
        ['Rattan Ceiling Shade', 130, 'images/rattan ceiling shade.jpeg'],
        ['Stone Wall Light', 210, 'images/stone wall light .jpeg'],
        ['Chrome Desk Lamp', 175, 'images/chrome desk lamp.jpeg'],
      ],
      textiles: [
        ['Moroccan Wool Rug (8x10 ft)', 890, 'images/moroccan wool rug.jpeg'],
        ['Linen Duvet Cover Set (Queen)', 240, 'images/linen duvet cover set.jpeg'],
        ['Chunky Knit Throw Blanket', 185, 'images/chunky knit throw blanket.jpeg'],
        ['Braided Jute Rug (6x9 ft)', 260, 'images/braided jute rug.jpeg'],
        ['Checkerboard Wool Rug (5x7 ft)', 310, 'images/checkerboard wool rug.jpeg'],
        ['Velvet Cushion Cover', 58, 'images/velvet cushion cover.jpeg'],
        ['Cotton Bath Towel Set', 92, 'images/cotton bath towel set.jpeg'],
        ['Printed Cotton Quilt', 210, 'images/printed cotton quilt.jpeg'],
        ['Sheer Linen Curtains (Pair)', 165, 'images/sheer linen curtains.jpeg'],
        ['Patterned Hallway Runner Rug', 220, 'images/patterned hallway runner rug.jpeg'],
      ],
      jewelry: [
        ['Gold Signet Ring', 115, 'images/gold signet ring.jpeg'],
        ['Pearl Drop Earrings', 98, 'images/pearl drop earrings.jpeg'],
        ['Silver Chain Necklace', 165, 'images/silver chain necklace.jpeg'],
        ['Brass Paperweight', 64, 'images/brass paperweight.jpeg'],
        ['Wooden Jewelry Box', 130, 'images/wooden jewelry box.jpeg'],
        ['Stone Ring Dish', 48, 'images/stone ring dish.jpeg'],
        ['Tortoiseshell Hair Claw', 24, 'images/tortoiseshell hair claw.jpeg'],
        ['Gold Snake Chain Necklace', 120, 'images/gold snake chain necklace.jpeg'],
        ['Brass Desk Calendar', 85, 'images/brass desk calendar.jpeg'],
        ['Marble Magnifying Glass', 58, 'images/marble magnifying glass.jpeg'],
      ],
      art: [
        ['Framed Abstract Print (Large)', 240, 'images/framed abstract print.jpeg'],
        ['Botanical Art Print', 65, 'images/botanical art print.jpeg'],
        ['Geometric Art Print', 110, 'images/geometric art print.jpeg'],
        ['Textured White Wall Art (Large)', 480, 'images/textured white wall art.jpeg'],
        ['Black & White Street Photo Print', 145, 'images/black & white street photo print.jpeg'],
        ['Japanese Landscape Print', 95, 'images/japanese landscape print.jpeg'],
        ['Block Print Art Poster', 75, 'images/block print art poster.jpeg'],
        ['Blue Cutout Art Print', 85, 'images/blue cutout art print.jpeg'],
        ['Carved Wood Wall Art', 390, 'images/carved wood wall art.jpeg'],
        ['Typography Art Poster', 120, 'images/typography art poster.jpeg'],
      ],
      vintage: [
        ['1970s Glass & Chrome Coffee Table', 1150, 'images/1970s glass & chrome coffee table.jpeg'],
        ['1960s Teak Magazine Rack', 280, 'images/1960s teak magazine rack.jpeg'],
        ['1950s Brass Sunburst Wall Clock', 340, 'images/1950s brass sunburst wall clock.jpeg'],
        ['1968 First-Edition Art Book', 190, 'images/1968 first edition art book.jpeg'],
        ['1980s Retro Table Lamp', 420, 'images/1980s retro table lamp.jpeg'],
        ['Vintage French Copper Pan', 165, 'images/vintage french copper pan.jpeg'],
        ['1970s Orange Mushroom Lamp', 310, 'images/1970s orange mushroom lamp.jpeg'],
        ['Antique Carved Wooden Box', 230, 'images/antique carved wooden box.jpeg'],
        ['1960s Coloured Glass Vase', 390, 'images/1960s coloured glass vase.jpeg'],
        ['Vintage Polaroid Camera', 295, 'images/vintage polaroid camera.jpeg'],
      ],
    };

    const SHOP_IDS = Object.keys(SHOPS);
    const FINISH_OPTIONS = ['Oiled Walnut', 'Natural Ash', 'Warm Limestone', 'Smoked Oak'];
    const MATERIALS = ['Kiln-Dried Hardwood', 'High-Fire Stoneware', 'Unbleached Linen & Wool', 'Solid Brass & Alabaster'];

    const CATALOG = [];
    CATEGORIES.forEach((cat, catIdx) => {
      const photos = CATEGORY_PHOTOS[cat.id];
      EXACT_ITEMS[cat.id].forEach(([title, price, customImage], i) => {
        const shopId = SHOP_IDS[(catIdx + i) % SHOP_IDS.length];
        const hasDiscount = (catIdx + i) % 3 === 0;
        const compareAtPrice = hasDiscount ? Math.round(price * 1.22) : null;
        const image = customImage || photos[i % photos.length];
        const localImageFile = `images/${cat.id}-${i + 1}.jpg`;
        CATALOG.push({
          id: `${cat.id}-${i + 1}`,
          title,
          category: cat.id,
          categoryName: cat.name,
          shopId,
          price,
          compareAtPrice,
          rating: Number((4.75 + ((i % 5) * 0.05)).toFixed(2)),
          reviewsCount: 24 + ((catIdx * 19 + i * 11) % 180),
          bestseller: i < 3,
          material: MATERIALS[(catIdx + i) % MATERIALS.length],
          dimensions: `${26 + (i % 24)} cm × ${18 + (i % 16)} cm`,
          description: `Handcrafted in small batches by ${SHOPS[shopId].name}. Balanced proportions, tactile surfaces, and everyday durability.`,
          finishes: FINISH_OPTIONS.slice(0, 3),
          image,
          localImageFile,
        });
      });
    });

    const ORDER_STAGES = [
      { label: 'Order Confirmed', desc: 'Order verified & queued' },
      { label: 'Studio Preparation', desc: 'Crafted, inspected & packed' },
      { label: 'In Transit', desc: 'Moving along carrier route' },
      { label: 'Delivered', desc: 'Arrived at destination' },
    ];

      const state = {
      uiMode: 'original',
      isExtraLargeText: false,
      currentView: 'home',
      selectedCategory: 'all',
      searchQuery: '',
      onlyDiscounted: false,
      sortBy: 'featured',
      selectedProductId: CATALOG[0].id,
      selectedFinish: CATALOG[0].finishes[0],
      personalization: '',
      isSignedIn: false,
      accountTab: 'tracking',
      checkoutStep: 'cart',
      recipientName: 'Nadia Perera',
      deliveryAddress: '26 Galle Face Terrace, Colombo 03',
      profile: {
        name: 'Nadia Perera',
        email: 'nadia@room26.studio',
        address: '26 Galle Face Terrace, Colombo 03',
      },
      paymentConfig: {
        method: 'card',
        cardholderName: 'Nadia Perera',
        cardNumber: '4532 8900 1234 4829',
        expiry: '09/28',
        cvv: '842',
      },
      localeSettings: {
        region: 'United Kingdom',
        language: 'English (UK)',
        currency: 'GBP',
      },
      favorites: ['seating-1', 'ceramics-1', 'lighting-1'],
      promoCode: '',
      cartItems: [
        {
          lineId: 'seating-1::Oiled Walnut::',
          productId: 'seating-1',
          shopId: 'soto',
          title: 'Fabric Lounge Chair',
          finish: 'Oiled Walnut',
          personalization: '',
          price: 680,
          qty: 1,
          image: CATALOG[0].image,
        },
      ],
      orders: [
        {
          id: 'R26-90412',
          placedAt: 'Nov 24, 2026',
          estimatedDelivery: 'Dec 03, 2026',
          trackingCode: 'TRK-R26-884120',
          stageIndex: 2,
          recipient: 'Nadia Perera',
          deliveryAddress: '26 Galle Face Terrace, Colombo 03',
          paymentMethodLabel: 'Visa ending in 4829',
          shopName: 'Soto Joinery',
          total: 680,
        },
      ],
      selectedOrderId: 'R26-90412',
      latestPlacedOrderId: null,
      threads: [
        {
          id: 'thread-soto',
          shopName: 'Soto Joinery',
          badge: 'Master Studio',
          messages: [
            {
              id: 'm1',
              sender: 'studio',
              text: 'Hello! Thank you for visiting Room26. Let us know if you need custom dimensions or finish samples.',
              time: 'Yesterday',
            },
          ],
        },
        {
          id: 'thread-kuro',
          shopName: 'Kuro Kiln Studio',
          badge: 'Star Maker',
          messages: [
            {
              id: 'm2',
              sender: 'studio',
              text: 'Our stoneware pieces are packed with protective cushioning for safe delivery.',
              time: '3 days ago',
            },
          ],
        },
      ],
      activeThreadId: 'thread-soto',
      messageDraft: '',
    };

    // -------------------------------------------------------------------------
    // 2. HELPERS (CURRENCY, TOAST, ESCAPE HTML)
    // -------------------------------------------------------------------------
    function formatCurrency(amount) {
      const cfg = CURRENCY_CONFIG[state.localeSettings.currency] || CURRENCY_CONFIG.USD;
      const converted = Math.round(Number(amount || 0) * cfg.rate);
      return `${cfg.symbol}${converted.toLocaleString()}`;
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

 let toastTimer = null;

    function showToast(msg) {
      const cleanMsg = String(msg || '').trim();
      if (!cleanMsg) return;

      const banner = document.getElementById('toast-banner');
      if (!banner) return;

      let textEl = document.getElementById('toast-text');
      if (!textEl) {
        textEl = document.createElement('span');
        textEl.id = 'toast-text';
        banner.appendChild(textEl);
      }

      textEl.textContent = cleanMsg;
      textEl.style.display = 'inline-block';
      textEl.style.visibility = 'visible';
      textEl.style.opacity = '1';
      textEl.style.color = '#FFFFFF';

      banner.classList.remove('hidden');
      banner.style.display = 'inline-flex';
      banner.style.visibility = 'visible';
      banner.style.opacity = '1';

      if (toastTimer) {
        clearTimeout(toastTimer);
      }

      toastTimer = setTimeout(() => {
        banner.style.display = 'none';
        banner.classList.add('hidden');
      }, 3000);
    }



    // -------------------------------------------------------------------------
    // 3. INTERFACE MODE & NAVIGATION CONTROLS
    // -------------------------------------------------------------------------
    function switchMode(mode, closeModal = false) {
      state.uiMode = mode === 'older-adults' ? 'older-adults' : 'original';
      if (state.uiMode === 'original') {
        state.isExtraLargeText = false;
      }
      const htmlEl = document.documentElement;
      htmlEl.classList.toggle('mode-senior', state.uiMode === 'older-adults');
      htmlEl.classList.toggle('mode-senior-xl', state.isExtraLargeText);

      const btnOrig = document.getElementById('btn-mode-original');
      const btnSen = document.getElementById('btn-mode-senior');
      const btnXl = document.getElementById('btn-xl-toggle');
      const catStrip = document.getElementById('category-strip');

      if (state.uiMode === 'older-adults') {
     btnSen.className = 'rounded-full font-bold px-2.5 py-1 text-xs bg-[#111111] text-white !min-h-0';
     btnOrig.className = 'rounded-full font-bold px-2.5 py-1 text-xs text-[#111111] hover:bg-[#ECEAE2] !min-h-0';
     btnXl.classList.remove('hidden');
     btnXl.classList.add('inline-flex');
     catStrip.classList.add('hidden');
   } else {
     btnOrig.className = 'rounded-full font-bold px-2.5 py-1 text-xs bg-[#111111] text-white !min-h-0';
     btnSen.className = 'rounded-full font-bold px-2.5 py-1 text-xs text-[#111111] hover:bg-[#ECEAE2] !min-h-0';
     btnXl.classList.add('hidden');
     btnXl.classList.remove('inline-flex');
     catStrip.classList.remove('hidden');
   }

      if (closeModal) {
        closeModalRoot();
      }
      renderApp();
      showToast(
        state.uiMode === 'older-adults'
          ? 'Switched to Older Adults (60+) Interface'
          : 'Switched to Original Interface'
      );
    }

    function toggleLargeTextBoost() {
      state.isExtraLargeText = !state.isExtraLargeText;
      document.documentElement.classList.toggle('mode-senior-xl', state.isExtraLargeText);
      const label = document.getElementById('xl-toggle-label');
      if (label) label.textContent = state.isExtraLargeText ? 'A−' : 'A+';
      renderApp();
      showToast(state.isExtraLargeText ? 'Text & buttons enlarged (A+)' : 'Restored standard 60+ scale');
    }

    function navigateTo(view) {
      state.currentView = view;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderApp();
    }

    function selectCategoryAndGo(catId) {
      state.selectedCategory = catId;
      navigateTo('discover');
    }

    function handleSearchInput(val) {
      state.searchQuery = val;
      const dInput = document.getElementById('desktop-search-input');
      const mInput = document.getElementById('mobile-search-input');
      if (dInput && dInput.value !== val) dInput.value = val;
      if (mInput && mInput.value !== val) mInput.value = val;
      if (state.currentView !== 'discover') {
        state.currentView = 'discover';
      }
      renderApp();
    }

    function handleSearchSubmit(e) {
      e.preventDefault();
      navigateTo('discover');
    }

    function toggleMobileSearch() {
      const bar = document.getElementById('mobile-search-bar');
      if (bar) bar.classList.toggle('hidden');
    }

    function handleAccountNavClick() {
      if (state.isSignedIn) {
        state.accountTab = 'tracking';
        navigateTo('account');
      } else {
        openAuthModal();
      }
    }

function deriveNameFromEmail(email) {
      const prefix = String(email || '').split('@')[0] || 'Shopper';
      return prefix
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
    }

    function applyShopperAccountDetails({ name, email, address }) {
      const cleanEmail = String(email || '').trim() || 'shopper@room26.studio';
      const cleanName = String(name || '').trim() || deriveNameFromEmail(cleanEmail);
      const cleanAddress = String(address || '').trim() || 'Enter your delivery address in Profile';

      state.isSignedIn = true;
      state.profile = {
        name: cleanName,
        email: cleanEmail,
        address: cleanAddress,
      };
      state.recipientName = cleanName;
      state.deliveryAddress = cleanAddress;

      // Sync cardholder name with the signed-in shopper
      state.paymentConfig = state.paymentConfig || {
        method: 'card',
        cardholderName: cleanName,
        cardNumber: '4000 0000 0000 0002',
        expiry: '09/28',
        cvv: '000',
      };
      state.paymentConfig.cardholderName = cleanName;

      try {
        localStorage.setItem(
          'room26_shopper_account',
          JSON.stringify({ profile: state.profile })
        );
      } catch (err) {
        // Ignore storage errors in restricted environments
      }
    }

    function openAuthModal(defaultTab = 'signin') {
      const root = document.getElementById('modal-root');
      if (!root) return;

      const isRegister = defaultTab === 'register';

      root.innerHTML = `
        <div role="dialog" aria-modal="true" onclick="closeModalRoot()" class="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div onclick="event.stopPropagation()" class="w-full max-w-md rounded-3xl bg-white border border-[#E6E4DD] shadow-2xl p-6 sm:p-8 space-y-5 my-auto">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-extrabold text-[#111111]">
                ${isRegister ? 'Create Room26 Account' : 'Sign In to Room26'}
              </h2>
              <button type="button" onclick="closeModalRoot()" class="w-9 h-9 rounded-full bg-[#F7F6F2] flex items-center justify-center !min-h-0">✕</button>
            </div>

            <!-- Switch between Sign In and Create Account -->
            <div class="grid grid-cols-2 gap-1.5 rounded-full bg-[#F7F6F2] p-1 border border-[#E6E4DD]">
              <button
                type="button"
                onclick="openAuthModal('signin')"
                class="rounded-full py-2 text-xs font-bold transition !min-h-0 ${!isRegister ? 'bg-[#111111] text-white' : 'text-[#111111]'}"
              >
                Sign In
              </button>
              <button
                type="button"
                onclick="openAuthModal('register')"
                class="rounded-full py-2 text-xs font-bold transition !min-h-0 ${isRegister ? 'bg-[#111111] text-white' : 'text-[#111111]'}"
              >
                Create Account
              </button>
            </div>

            <form onsubmit="handleShopperAuthSubmit(event, ${isRegister})" class="space-y-4">
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">Full Name</label>
                <input
                  id="auth-name-input"
                  type="text"
                  ${isRegister ? 'required' : ''}
                  placeholder="Enter your full name"
                  class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm text-[#111111]"
                />
              </div>

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">Email Address</label>
                <input
                  id="auth-email-input"
                  type="email"
                  required
                  placeholder="you@example.com"
                  class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm text-[#111111]"
                />
              </div>

              ${
                isRegister
                  ? `
                    <div>
                      <label class="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">Delivery Address</label>
                      <input
                        id="auth-address-input"
                        type="text"
                        required
                        placeholder="Street address, City, Postal Code"
                        class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm text-[#111111]"
                      />
                    </div>
                  `
                  : ''
              }

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">Password</label>
                <input
                  id="auth-pass-input"
                  type="password"
                  required
                  placeholder="••••••••"
                  class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm text-[#111111]"
                />
              </div>

              <button type="submit" class="w-full rounded-full bg-[#111111] text-white py-3 text-sm font-bold hover:bg-[#2A2A2A] transition">
                ${isRegister ? 'Create Account & Continue' : 'Sign In & Continue'}
              </button>
            </form>
          </div>
        </div>
      `;
    }

    function handleShopperAuthSubmit(e, isRegister) {
      e.preventDefault();
      const nameVal = (document.getElementById('auth-name-input')?.value || '').trim();
      const emailVal = (document.getElementById('auth-email-input')?.value || '').trim();
      const addrVal = (document.getElementById('auth-address-input')?.value || '').trim();

      // Check if this email was previously saved on this browser
      let savedProfile = null;
      try {
        const raw = localStorage.getItem('room26_shopper_account');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.profile?.email?.toLowerCase() === emailVal.toLowerCase()) {
            savedProfile = parsed.profile;
          }
        }
      } catch (err) {
        // Ignore storage errors
      }

      applyShopperAccountDetails({
        name: nameVal || savedProfile?.name || deriveNameFromEmail(emailVal),
        email: emailVal,
        address: addrVal || savedProfile?.address || 'Enter your delivery address in Profile',
      });

      closeModalRoot();
      renderApp();
      if (typeof showToast === 'function') {
        showToast(
          isRegister
            ? `Account created for ${state.profile.name}`
            : `Welcome back, ${state.profile.name}`
        );
      }
    }

    // -------------------------------------------------------------------------
    // 4. CART, FAVORITES & ORDER ACTIONS
    // -------------------------------------------------------------------------
    function toggleFavorite(productId) {
      const idx = state.favorites.indexOf(productId);
      if (idx >= 0) {
        state.favorites.splice(idx, 1);
        showToast('Removed from Saved Wishlist');
      } else {
        state.favorites.unshift(productId);
        showToast('Saved to Wishlist');
      }
      renderApp();
    }

    function addToCart(productId, finish, personalization) {
      const product = CATALOG.find((p) => p.id === productId);
      if (!product) return;
      const cleanFinish = finish || product.finishes[0];
      const cleanNote = (personalization || '').trim();
      const lineId = `${product.id}::${cleanFinish}::${cleanNote}`;
      const existing = state.cartItems.find((i) => i.lineId === lineId);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cartItems.push({
          lineId,
          productId: product.id,
          shopId: product.shopId,
          title: product.title,
          finish: cleanFinish,
          personalization: cleanNote,
          price: product.price,
          qty: 1,
          image: product.image,
        });
      }
      showToast(`Added “${product.title}” to cart`);
      renderApp();
    }

    function updateCartQty(lineId, nextQty) {
      if (nextQty <= 0) {
        state.cartItems = state.cartItems.filter((i) => i.lineId !== lineId);
      } else {
        const item = state.cartItems.find((i) => i.lineId === lineId);
        if (item) item.qty = nextQty;
      }
      renderApp();
    }

    function applyPromo(code) {
      const upper = (code || '').trim().toUpperCase();
      if (PROMO_CODES[upper]) {
        state.promoCode = upper;
        showToast(`Applied ${PROMO_CODES[upper].label}`);
      } else {
        showToast('Try promo code ROOM26, WELCOME10, or STUDIO20');
      }
      renderApp();
    }

    function advanceOrderStage(orderId) {
      const ord = state.orders.find((o) => o.id === orderId);
      if (!ord) return;
      ord.stageIndex = Math.min(ORDER_STAGES.length - 1, ord.stageIndex + 1);
      showToast(`Updated #${orderId} to ${ORDER_STAGES[ord.stageIndex].label}`);
      renderApp();
    }

    // -------------------------------------------------------------------------
    // 5. ONE-CLICK PUBLISHABLE .ZIP EXPORTER (HTML + CSS + JS + IMAGES FOLDER)
    // -------------------------------------------------------------------------
    async function downloadPublishZip() {
      if (typeof JSZip === 'undefined') {
        showToast('ZIP library still loading — please try again in a second.');
        return;
      }

      showToast('Building publishable Room26 .ZIP with images/ folder...');

      try {
        const zip = new JSZip();
        const imgFolder = zip.folder('images');

        // Extract standalone CSS and JS from current document
        const cssContent = document.getElementById('room26-custom-styles')?.textContent?.trim() || '';
        const jsContent = document.getElementById('room26-app-script')?.textContent?.trim() || '';

        // Build clean publish-ready index.html linking styles.css and app.js
        const rawHtml = document.documentElement.outerHTML;
        const cleanHtml = '<!DOCTYPE html>\n' + rawHtml
          .replace(/<style id="room26-custom-styles">[\s\S]*?<\/style>/, '<link rel="stylesheet" href="styles.css" />')
          .replace(/<script id="room26-app-script">[\s\S]*?<\/script>/, '<script src="app.js"><\/script>');

        zip.file('index.html', cleanHtml);
        zip.file('styles.css', cssContent);
        zip.file('app.js', jsContent);

        // Fetch unique product images into images/ folder (with SVG fallback if offline/CORS)
        const uniquePhotos = new Map();
        CATALOG.forEach((item) => {
          if (!uniquePhotos.has(item.image)) {
            uniquePhotos.set(item.image, `${item.id}.jpg`);
          }
        });

        let fetchedCount = 0;
        const manifestLines = ['ROOM26 — PUBLISHABLE IMAGE MANIFEST', '====================================', ''];

        for (const [url, filename] of uniquePhotos.entries()) {
          manifestLines.push(`${filename}  <-  ${url}`);
          try {
            const resp = await fetch(url, { mode: 'cors' });
            if (resp.ok) {
              const blob = await resp.blob();
              imgFolder.file(filename, blob);
              fetchedCount++;
            } else {
              throw new Error('HTTP ' + resp.status);
            }
          } catch {
            // Include clean placeholder SVG if remote fetch is restricted
            const svgFallback = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#F7F6F2"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#8C6A43">Room26 Studio Asset (${filename})</text></svg>`;
            imgFolder.file(filename.replace('.jpg', '.svg'), svgFallback);
          }
        }

        imgFolder.file('IMAGE_SOURCES.txt', manifestLines.join('\n'));
        zip.file(
          'README.txt',
          [
            'ROOM26 LUXURY MARKETPLACE — PUBLISHABLE STATIC WEBSITE',
            '------------------------------------------------------',
            'Included files:',
            '  1. index.html   - Main HTML entry page',
            '  2. styles.css   - Custom styles & 60+ accessibility scaling rules',
            '  3. app.js       - Complete catalog, cart, checkout, order tracker & modals',
            `  4. image/      - Folder with ${uniquePhotos.size} product image assets (${fetchedCount} binary JPEGs bundled)`,
            '',
            'To publish: Upload the entire unzipped folder to Netlify, Vercel, GitHub Pages, or any web host.',
          ].join('\n')
        );

        const zipBlob = await zip.generateAsync({ type: 'blob' });
        const dlUrl = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = dlUrl;
        a.download = 'room26-publish-website.zip';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(dlUrl), 1500);

        showToast('Downloaded room26-publish-website.zip!');
      } catch (err) {
        showToast('Could not generate ZIP: ' + (err?.message || 'Unknown error'));
      }
    }

    // -------------------------------------------------------------------------
    // 6. COMPONENT RENDERERS (CARDS, VIEWS & MODALS)
    // -------------------------------------------------------------------------
    function renderProductCard(product) {
      const shop = SHOPS[product.shopId];
      const isFav = state.favorites.includes(product.id);
      const discountPct = product.compareAtPrice
        ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
        : 0;

      return `
        <article class="rounded-3xl bg-white border border-[#E6E4DD] hover:shadow-md transition flex flex-col justify-between overflow-hidden">
          <div>
            <div class="relative aspect-[4/3] bg-[#ECEAE2] overflow-hidden">
              <button type="button" onclick="openProductDetail('${product.id}')" class="w-full h-full block text-left !p-0 !min-h-0">
                <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" class="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300" />
              </button>
              <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                ${discountPct > 0 ? `<span class="rounded-full bg-[#8C6A43] text-white px-3 py-1 text-[11px] font-extrabold">Save ${discountPct}%</span>` : ''}
                ${product.bestseller ? `<span class="rounded-full bg-[#111111] text-white px-3 py-1 text-[11px] font-bold">Bestseller</span>` : ''}
              </div>
             <button
  type="button"
  onclick="toggleFavorite('${product.id}')"
  aria-label="${isFav ? 'Remove from favorites' : 'Save to favorites'}"
  class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#E6E4DD] hover:border-[#111111] flex items-center justify-center transition !p-0 !min-h-0"
>
  <svg
    class="w-4 h-4 transition ${isFav ? 'text-rose-600 fill-rose-600' : 'text-[#111111] fill-none'}"
    viewBox="0 0 24 24"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
</button>

            </div>

            <div class="p-4 space-y-1.5">
              <div class="flex items-center justify-between gap-2 text-xs text-[#666666]">
                <span class="font-semibold text-[#8C6A43] truncate">${escapeHtml(shop.name)}</span>
                <span class="font-bold text-[#111111]">★ ${product.rating}</span>
              </div>
              <button type="button" onclick="openProductDetail('${product.id}')" class="block text-left font-bold text-[#111111] hover:text-[#8C6A43] text-sm sm:text-base !p-0 !min-h-0">
                ${escapeHtml(product.title)}
              </button>
              <p class="text-xs text-[#666666]">${escapeHtml(product.categoryName)} • ${escapeHtml(product.material)}</p>
            </div>
          </div>

          <div class="px-4 py-3 border-t border-[#F0EFEA] flex items-center justify-between gap-3">
            <div class="flex items-baseline gap-2">
              <span class="price-tag font-extrabold text-[#111111] text-base tabular-nums">${formatCurrency(product.price)}</span>
              ${product.compareAtPrice ? `<span class="text-[#777777] line-through text-xs tabular-nums">${formatCurrency(product.compareAtPrice)}</span>` : ''}
            </div>
            <button type="button" onclick="addToCart('${product.id}')" class="rounded-full bg-[#111111] text-white font-bold px-3.5 py-1.5 text-xs hover:bg-[#2A2A2A] transition !min-h-0">
              Add to Cart
            </button>
          </div>
        </article>
      `;
    }

    function openProductDetail(productId) {
      const product = CATALOG.find((p) => p.id === productId);
      if (!product) return;
      state.selectedProductId = productId;
      state.selectedFinish = product.finishes[0];
      state.personalization = '';
      navigateTo('product');
    }

    function renderHomeView() {
      const featured = CATALOG.filter((p) => p.bestseller).slice(0, 8);
      const discounted = CATALOG.filter((p) => Boolean(p.compareAtPrice)).slice(0, 4);

      return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
          <section class="rounded-3xl bg-[#F7F6F2] border border-[#E6E4DD] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div class="lg:col-span-7 p-6 sm:p-10 space-y-4">
              <span class="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E6E4DD] px-3.5 py-1 text-xs font-bold text-[#8C6A43]">
                Room26 Curated Marketplace • 70 Objects
              </span>
              <h1 class="font-extrabold tracking-tight text-[#111111] text-3xl sm:text-5xl leading-[1.1]">
                Crafted for Focus. Designed for Life.
              </h1>
              <p class="text-[#555555] max-w-xl text-sm sm:text-base">
                Explore handcrafted pieces from independent studios, with seasonal discounts, adaptive 60+ accessibility. 
              </p>
              <div class="flex flex-wrap items-center gap-3 pt-1">
                <button type="button" onclick="selectCategoryAndGo('all')" class="rounded-full bg-[#111111] text-white font-bold px-6 py-3 text-sm hover:bg-[#2A2A2A] transition">
                  Browse All Pieces
                </button>
                 <button type="button" onclick="navigateTo('deals')"
              class="rounded-full bg-white border border-[#111111] text-[#111111] font-semibold px-5 py-3 text-sm hover:bg-[#ECEAE2] transition inline-flex items-center gap-2">
              <i data-lucide="percent" class="w-4 h-4 text-[#8C6A43]"></i>
              <span>View Deals</span>
            </button>
              </div>
            </div>
            <div class="lg:col-span-5 h-64 sm:h-80 lg:h-full min-h-[280px] bg-[#ECEAE2]">
              <img src="${CATALOG[0].image}" alt="Room26 sculpted lounge chair" class="w-full h-full object-cover" />
            </div>
          </section>

          <section class="space-y-4">
            <h2 class="font-extrabold text-[#111111] text-xl sm:text-2xl">Categories</h2>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
              ${CATEGORIES.map((cat, idx) => `
                <button type="button" onclick="selectCategoryAndGo('${cat.id}')" class="rounded-2xl bg-[#F7F6F2] hover:bg-[#EFECE6] border border-[#E6E4DD] text-left p-4 transition flex flex-col justify-between gap-3">
                  <span class="text-xs font-extrabold uppercase tracking-wider text-[#8C6A43]">0${idx + 1}</span>
                  <p class="font-bold text-[#111111] text-sm">${escapeHtml(cat.name)}</p>
                </button>
              `).join('')}
            </div>
          </section>

          <section class="space-y-5">
            <div class="flex items-center justify-between">
              <h2 class="font-extrabold text-[#111111] text-xl sm:text-2xl">Featured &amp; Bestselling</h2>
              <button type="button" onclick="selectCategoryAndGo('all')" class="font-bold text-[#8C6A43] hover:underline text-xs sm:text-sm !min-h-0">View all 70 →</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${featured.map(renderProductCard).join('')}
            </div>
          </section>

          <section class="space-y-5">
            <div class="flex items-center justify-between">
              <h2 class="font-extrabold text-[#111111] text-xl sm:text-2xl">Special Pricing &amp; Discounts</h2>
              <button type="button" onclick="navigateTo('deals')" class="rounded-full bg-[#F7F6F2] border border-[#111111] text-[#111111] font-bold px-4 py-2 text-xs !min-h-0">All Deals</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${discounted.map(renderProductCard).join('')}
            </div>
          </section>
        </div>
      `;
    }

    function renderDiscoverView() {
      const q = state.searchQuery.trim().toLowerCase();
      let items = CATALOG.filter((item) => {
        const matchCat = state.selectedCategory === 'all' || item.category === state.selectedCategory;
        const matchDisc = !state.onlyDiscounted || Boolean(item.compareAtPrice);
        const matchQ =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.categoryName.toLowerCase().includes(q) ||
          item.material.toLowerCase().includes(q);
        return matchCat && matchDisc && matchQ;
      });

      if (state.sortBy === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
      if (state.sortBy === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);

      const catObj = CATEGORIES.find((c) => c.id === state.selectedCategory);

      return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 class="font-extrabold text-[#111111] text-2xl sm:text-3xl">
                ${state.selectedCategory === 'all' ? 'All Room26 Objects (70)' : `${escapeHtml(catObj?.name)} (10 Items)`}
              </h1>
              <p class="text-sm text-[#666666]">Showing ${items.length} pieces</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="state.onlyDiscounted = !state.onlyDiscounted; renderApp();" class="rounded-full px-3.5 py-2 text-xs font-bold border ${state.onlyDiscounted ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white text-[#111111] border-[#E6E4DD]'} !min-h-0">
                Discounted Only
              </button>
              <select onchange="state.sortBy = this.value; renderApp();" class="rounded-full bg-[#F7F6F2] border border-[#E6E4DD] px-3.5 py-2 text-xs font-semibold !min-h-0">
                <option value="featured" ${state.sortBy === 'featured' ? 'selected' : ''}>Sort: Curated</option>
                <option value="price-asc" ${state.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                <option value="price-desc" ${state.sortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
              </select>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="selectCategoryAndGo('all')" class="rounded-full px-4 py-1.5 text-xs font-bold border ${state.selectedCategory === 'all' ? 'bg-[#111111] text-white border-[#111111]' : 'bg-[#F7F6F2] border-[#E6E4DD]'} !min-h-0">
              All
            </button>
            ${CATEGORIES.map((c) => `
              <button type="button" onclick="selectCategoryAndGo('${c.id}')" class="rounded-full px-4 py-1.5 text-xs font-bold border ${state.selectedCategory === c.id ? 'bg-[#111111] text-white border-[#111111]' : 'bg-[#F7F6F2] border-[#E6E4DD]'} !min-h-0">
                ${escapeHtml(c.name)}
              </button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${items.map(renderProductCard).join('')}
          </div>
        </div>
      `;
    }

    function renderProductDetailView() {
      const product = CATALOG.find((p) => p.id === state.selectedProductId) || CATALOG[0];
      const shop = SHOPS[product.shopId];
      const isFav = state.favorites.includes(product.id);

      return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
          <button type="button" onclick="navigateTo('discover')" class="rounded-full bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2 text-xs font-bold !min-h-0">
            ← Back to Catalog
          </button>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-7 rounded-3xl bg-[#F7F6F2] border border-[#E6E4DD] overflow-hidden aspect-[4/3]">
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" class="w-full h-full object-cover" />
            </div>

            <div class="lg:col-span-5 rounded-3xl bg-white border border-[#E6E4DD] p-6 space-y-5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-[#8C6A43] uppercase">${escapeHtml(shop.name)} • ${escapeHtml(shop.badge)}</span>
                <span class="font-bold">★ ${product.rating} (${product.reviewsCount})</span>
              </div>

              <h1 class="font-extrabold text-2xl sm:text-3xl text-[#111111]">${escapeHtml(product.title)}</h1>

              <div class="flex items-baseline gap-3">
                <span class="price-tag font-extrabold text-2xl sm:text-3xl text-[#111111]">${formatCurrency(product.price)}</span>
                ${product.compareAtPrice ? `<span class="text-[#777777] line-through">${formatCurrency(product.compareAtPrice)}</span>` : ''}
              </div>

              <p class="text-sm text-[#444444]">${escapeHtml(product.description)}</p>

              <div class="space-y-2">
                <label class="block text-xs font-bold uppercase text-[#111111]">Select Finish</label>
                <div class="flex flex-wrap gap-2">
                  ${product.finishes.map((fin) => `
                    <button type="button" onclick="state.selectedFinish = '${escapeHtml(fin)}'; renderApp();" class="rounded-full px-3.5 py-1.5 text-xs font-semibold border ${state.selectedFinish === fin ? 'bg-[#111111] text-white border-[#111111]' : 'bg-[#F7F6F2] border-[#E6E4DD]'} !min-h-0">
                      ${escapeHtml(fin)}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="space-y-1.5">
                <label class="block text-xs font-bold uppercase text-[#111111]">Personalization Note (Optional)</label>
                <input type="text" value="${escapeHtml(state.personalization)}" oninput="state.personalization = this.value" placeholder="Monogram or gift note..." class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm" />
              </div>

              <div class="flex gap-3 pt-2">
                <button type="button" onclick="addToCart('${product.id}', state.selectedFinish, state.personalization)" class="flex-1 rounded-full bg-[#111111] text-white font-bold py-3.5 text-sm hover:bg-[#2A2A2A]">
                  Add to Cart — ${formatCurrency(product.price)}
                </button>
                <button type="button" onclick="toggleFavorite('${product.id}')" class="rounded-full border border-[#E6E4DD] px-4 py-3.5 text-sm font-bold">
                  ${isFav ? 'Saved ♥' : 'Save ♡'}
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function proceedToCheckout() {
      if (!state.isSignedIn) {
        showToast('Please sign in before proceeding to checkout');
        openAuthModal();
        return;
      }
      if (!hasValidPayment()) {
        showToast('Please select a payment method and enter card details');
        state.accountTab = 'payment';
        navigateTo('account');
        return;
      }
      state.checkoutStep = 'checkout';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderApp();
    }

    function advanceOrderStage(orderId) {
      const ord = state.orders.find((o) => o.id === orderId);
      if (!ord) return;
      ord.stageIndex = Math.min(ORDER_STAGES.length - 1, (ord.stageIndex || 0) + 1);
      const stage = ORDER_STAGES[ord.stageIndex];
      ord.checkpoints = ord.checkpoints || [];
      ord.checkpoints.unshift({
        title: stage.label,
        time: 'Just now',
        detail: stage.desc,
        location: ord.shopName || 'Room26 Studio',
      });
      showToast(`Updated #${orderId} to ${stage.label}`);
      renderApp();
    }

    function resetOrderStage(orderId) {
      const ord = state.orders.find((o) => o.id === orderId);
      if (!ord) return;
      ord.stageIndex = 0;
      ord.checkpoints = [
        {
          title: 'Order confirmed',
          time: 'Just now',
          detail: 'Payment verified and order sent to studio bench.',
          location: 'Room26 Marketplace',
        },
      ];
      showToast(`Reset #${orderId} tracker to Step 01`);
      renderApp();
    }

    function confirmCheckoutOrder(e) {
      e.preventDefault();
      if (!state.isSignedIn) {
        openAuthModal();
        return;
      }
      if (!hasValidPayment()) {
        state.accountTab = 'payment';
        navigateTo('account');
        return;
      }

      const subtotal = state.cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
      const promo = state.promoCode ? PROMO_CODES[state.promoCode] : null;
      const discount = promo ? Math.round((subtotal * promo.discountPercent) / 100) : 0;
      const shipping = state.cartItems.length > 0 ? 14 : 0;
      const total = Math.max(0, subtotal - discount + shipping);

      const primaryShop = SHOPS[state.cartItems[0]?.shopId] || SHOPS.soto;
      const newId = `R26-${Math.floor(91000 + Math.random() * 8999)}`;

      const newOrder = {
        id: newId,
        placedAt: 'Today',
        estimatedDelivery: 'In 5–7 business days',
        trackingCode: `TRK-${newId}`,
        carrier: 'Room26 Courier Network',
        stageIndex: 0,
        recipient: state.recipientName || state.profile.name,
        deliveryAddress: state.deliveryAddress || state.profile.address,
        paymentMethodLabel:
          state.paymentConfig.method === 'card'
            ? `Card ending in ${(state.paymentConfig.cardNumber || '').replace(/\s+/g, '').slice(-4) || '4829'}`
            : 'Cash on Delivery',
        shopId: primaryShop.id,
        shopName: primaryShop.name,
        total,
        checkpoints: [
          {
            title: 'Order confirmed',
            time: 'Just now',
            detail: 'Payment verified and order sent to studio bench.',
            location: 'Room26 Marketplace',
          },
        ],
      };

      state.orders.unshift(newOrder);
      state.selectedOrderId = newId;
      state.latestPlacedOrderId = newId;
      state.cartItems = [];
      state.checkoutStep = 'confirmed';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`Order #${newId} confirmed`);
      renderApp();
    }

    function downloadCheckoutReceipt(orderId) {
      const order = state.orders.find((o) => o.id === orderId);
      if (!order) return;
      const lines = [
        'ROOM26 MARKETPLACE — ORDER RECEIPT',
        `Order ID: #${order.id}`,
        `Tracking: ${order.trackingCode}`,
        `Recipient: ${order.recipient}`,
        `Address: ${order.deliveryAddress}`,
        `Payment: ${order.paymentMethodLabel}`,
        `Total Paid: ${formatCurrency(order.total)}`,
      ].join('\n');

      const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Room26-Receipt-${order.id}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 500);
      showToast(`Downloaded receipt for #${order.id}`);
    }

    function renderOrderTrackerCard(order) {
      if (!order) return '';
      const stageIdx = Math.max(0, Math.min(3, order.stageIndex || 0));
      const pct = ((stageIdx + 1) / ORDER_STAGES.length) * 100;
      const checkpoints =
        order.checkpoints && order.checkpoints.length > 0
          ? order.checkpoints
          : [
              {
                title: 'Order confirmed',
                time: 'Just now',
                detail: 'Payment verified and order sent to studio bench.',
                location: 'Room26 Marketplace',
              },
            ];

      return `
        <section class="rounded-3xl bg-white border border-[#E6E4DD] p-6 sm:p-7 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="rounded-full bg-[#111111] text-white px-3 py-1 text-xs font-bold">
                  Order #${escapeHtml(order.id)}
                </span>
                <span class="rounded-full bg-[#F7F6F2] border border-[#E6E4DD] px-3 py-1 text-xs font-bold text-[#8C6A43]">
                  ${ORDER_STAGES[stageIdx].label}
                </span>
                <span class="text-xs text-[#666666]">Tracking: ${escapeHtml(order.trackingCode)}</span>
              </div>
              <h2 class="font-extrabold text-lg sm:text-xl text-[#111111]">
                Estimated Delivery: ${escapeHtml(order.estimatedDelivery)}
              </h2>
              <p class="text-xs text-[#555555] mt-0.5">
                ${escapeHtml(order.shopName)} • Carrier: ${escapeHtml(order.carrier || 'Room26 Courier Network')}
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              ${
                stageIdx < 3
                  ? `<button type="button" onclick="advanceOrderStage('${escapeHtml(order.id)}')" class="rounded-full bg-[#111111] text-white px-4 py-2.5 text-xs font-bold hover:bg-[#2A2A2A] transition inline-flex items-center gap-1.5">
                       <span>Simulate Next Stage</span>
                     </button>`
                  : ''
              }
              ${
                stageIdx > 0
                  ? `<button type="button" onclick="resetOrderStage('${escapeHtml(order.id)}')" class="rounded-full bg-[#F7F6F2] border border-[#111111] text-[#111111] px-3.5 py-2.5 text-xs font-semibold hover:bg-[#ECEAE2] transition">
                       Restart Tracker
                     </button>`
                  : ''
              }
            </div>
          </div>

          <div class="w-full h-2.5 rounded-full bg-[#EFECE6] overflow-hidden">
            <div class="h-full rounded-full bg-[#111111] transition-all duration-300" style="width:${pct}%"></div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            ${ORDER_STAGES.map((st, idx) => `
              <div class="rounded-2xl p-4 border ${
                idx === stageIdx
                  ? 'bg-[#F7F6F2] border-2 border-[#111111]'
                  : idx < stageIdx
                  ? 'bg-white border-[#8C6A43]'
                  : 'bg-[#FAF9F6] border-[#E6E4DD] opacity-65'
              }">
                <div class="flex items-center justify-between mb-2">
                  <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    idx <= stageIdx ? 'bg-[#111111] text-white' : 'bg-[#ECEAE2] text-[#666666]'
                  }">
                    ${idx <= stageIdx ? '✓' : idx + 1}
                  </span>
                  <span class="text-xs font-bold text-[#8C6A43]">Step 0${idx + 1}</span>
                </div>
                <p class="font-bold text-sm text-[#111111]">${st.label}</p>
                <p class="text-xs text-[#555555] mt-1">${st.desc}</p>
              </div>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 border-t border-[#EFECE6]">
            <div class="lg:col-span-7 space-y-2.5">
              <h3 class="font-extrabold text-sm text-[#111111]">Shipment Checkpoints</h3>
              ${checkpoints.map((cp) => `
                <div class="rounded-2xl bg-[#F7F6F2] p-4 space-y-1">
                  <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="font-bold text-[#111111]">${escapeHtml(cp.title)}</span>
                    <span class="text-[#666666]">${escapeHtml(cp.time)}</span>
                  </div>
                  <p class="text-xs text-[#444444]">${escapeHtml(cp.detail)}</p>
                  <p class="text-xs font-bold text-[#8C6A43]">${escapeHtml(cp.location)}</p>
                </div>
              `).join('')}
            </div>

            <div class="lg:col-span-5 rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] p-5 flex flex-col justify-between gap-4">
              <div class="space-y-1.5 text-xs sm:text-sm">
                <h3 class="font-extrabold text-sm text-[#111111]">Delivery &amp; Concierge</h3>
                <p class="text-[#333333]"><strong>Recipient:</strong> ${escapeHtml(order.recipient)}</p>
                <p class="text-[#333333]"><strong>Address:</strong> ${escapeHtml(order.deliveryAddress)}</p>
                <p class="text-[#333333]"><strong>Payment:</strong> ${escapeHtml(order.paymentMethodLabel)}</p>
                <p class="font-extrabold text-[#111111] pt-1">Total Paid: ${formatCurrency(order.total)}</p>
              </div>

              <div class="flex flex-wrap gap-2">
                <button
                  type="button"
                  onclick="state.accountTab='messages'; navigateTo('account');"
                  class="rounded-full bg-white border border-[#111111] text-[#111111] px-4 py-2 text-xs font-bold hover:bg-[#ECEAE2] transition"
                >
                  Message ${escapeHtml(order.shopName)}
                </button>
                <button
                  type="button"
                  onclick="downloadCheckoutReceipt('${escapeHtml(order.id)}')"
                  class="rounded-full bg-[#111111] text-white px-4 py-2 text-xs font-bold hover:bg-[#2A2A2A] transition"
                >
                  Receipt
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

function ensureCheckoutHelpers() {
      state.checkoutStep = state.checkoutStep || 'cart';
      state.cartItems = state.cartItems || [];
      state.orders = state.orders || [];
      state.profile = state.profile || {
        name: 'Nadia Perera',
        email: 'nadia@room26.studio',
        address: '26 Galle Face Terrace, Colombo 03',
      };
      state.paymentConfig = state.paymentConfig || {
        method: 'card',
        cardholderName: 'Nadia Perera',
        cardNumber: '4532 8900 1234 4829',
        expiry: '09/28',
        cvv: '842',
      };
    }

    function checkCartPaymentReady() {
      ensureCheckoutHelpers();
      const p = state.paymentConfig;
      if (!p || !p.method) return false;
      if (p.method === 'cash') return true;
      if (p.method === 'card') {
        const digits = String(p.cardNumber || '').replace(/\s+/g, '');
        if (typeof isRealWorkingCardNumber === 'function' && isRealWorkingCardNumber(digits)) {
          return false;
        }
        return (
          digits.length >= 13 &&
          digits.length <= 16 &&
          Boolean(String(p.cardholderName || '').trim()) &&
          /^(0[1-9]|1[0-2])\/\d{2}$/.test(String(p.expiry || '').trim()) &&
          /^\d{3,4}$/.test(String(p.cvv || '').trim())
        );
      }
      return false;
    }

    function proceedToCheckout() {
      ensureCheckoutHelpers();
      if (!state.isSignedIn) {
        if (typeof showToast === 'function') showToast('Please sign in before proceeding to checkout');
        if (typeof openAuthModal === 'function') openAuthModal();
        return;
      }
      if (!checkCartPaymentReady()) {
        if (typeof showToast === 'function') showToast('Please select a payment method and enter card details');
        state.accountTab = 'payment';
        navigateTo('account');
        return;
      }
      state.checkoutStep = 'checkout';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderApp();
    }

    function advanceOrderStage(orderId) {
      const stages = [
        { label: 'Order Confirmed', desc: 'Order verified & queued' },
        { label: 'Studio Preparation', desc: 'Crafted, inspected & packed' },
        { label: 'In Transit', desc: 'Moving along carrier route' },
        { label: 'Delivered', desc: 'Arrived at destination' },
      ];
      const ord = (state.orders || []).find((o) => o.id === orderId);
      if (!ord) return;
      ord.stageIndex = Math.min(stages.length - 1, (ord.stageIndex || 0) + 1);
      const stage = stages[ord.stageIndex];
      ord.checkpoints = ord.checkpoints || [];
      ord.checkpoints.unshift({
        title: stage.label,
        time: 'Just now',
        detail: stage.desc,
        location: ord.shopName || 'Room26 Studio',
      });
      if (typeof showToast === 'function') showToast(`Updated #${orderId} to ${stage.label}`);
      renderApp();
    }

    function resetOrderStage(orderId) {
      const ord = (state.orders || []).find((o) => o.id === orderId);
      if (!ord) return;
      ord.stageIndex = 0;
      ord.checkpoints = [
        {
          title: 'Order confirmed',
          time: 'Just now',
          detail: 'Payment verified and order sent to studio bench.',
          location: 'Room26 Marketplace',
        },
      ];
      if (typeof showToast === 'function') showToast(`Reset #${orderId} tracker to Step 01`);
      renderApp();
    }

    function confirmCheckoutOrder(e) {
      e.preventDefault();
      ensureCheckoutHelpers();
      if (!state.isSignedIn) {
        if (typeof openAuthModal === 'function') openAuthModal();
        return;
      }
      if (!checkCartPaymentReady()) {
        state.accountTab = 'payment';
        navigateTo('account');
        return;
      }

      const subtotal = state.cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
      const promo = state.promoCode && typeof PROMO_CODES !== 'undefined' ? PROMO_CODES[state.promoCode] : null;
      const discount = promo ? Math.round((subtotal * promo.discountPercent) / 100) : 0;
      const shipping = state.cartItems.length > 0 ? 14 : 0;
      const total = Math.max(0, subtotal - discount + shipping);

      const shopObj =
        typeof SHOPS !== 'undefined' && state.cartItems[0] && SHOPS[state.cartItems[0].shopId]
          ? SHOPS[state.cartItems[0].shopId]
          : { id: 'soto', name: 'Soto Joinery' };

      const newId = `R26-${Math.floor(91000 + Math.random() * 8999)}`;
      const cardLast4 = String(state.paymentConfig.cardNumber || '').replace(/\s+/g, '').slice(-4) || '4829';

      const newOrder = {
        id: newId,
        placedAt: 'Today',
        estimatedDelivery: 'In 5–7 business days',
        trackingCode: `TRK-${newId}`,
        carrier: 'Room26 Courier Network',
        stageIndex: 0,
        recipient: state.recipientName || state.profile.name,
        deliveryAddress: state.deliveryAddress || state.profile.address,
        paymentMethodLabel:
          state.paymentConfig.method === 'card'
            ? `Card ending in ${cardLast4}`
            : 'Cash on Delivery',
        shopId: shopObj.id,
        shopName: shopObj.name,
        total,
        checkpoints: [
          {
            title: 'Order confirmed',
            time: 'Just now',
            detail: 'Payment verified and order sent to studio bench.',
            location: 'Room26 Marketplace',
          },
        ],
      };

      state.orders.unshift(newOrder);
      state.selectedOrderId = newId;
      state.latestPlacedOrderId = newId;
      state.cartItems = [];
      state.checkoutStep = 'confirmed';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (typeof showToast === 'function') showToast(`Order #${newId} confirmed`);
      renderApp();
    }

    function downloadCheckoutReceipt(orderId) {
      const order = (state.orders || []).find((o) => o.id === orderId);
      if (!order) return;
      const lines = [
        'ROOM26 MARKETPLACE — ORDER RECEIPT',
        `Order ID: #${order.id}`,
        `Tracking: ${order.trackingCode}`,
        `Recipient: ${order.recipient}`,
        `Address: ${order.deliveryAddress}`,
        `Payment: ${order.paymentMethodLabel}`,
        `Total Paid: ${formatCurrency(order.total)}`,
      ].join('\n');

      const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Room26-Receipt-${order.id}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 500);
      if (typeof showToast === 'function') showToast(`Downloaded receipt for #${order.id}`);
    }

    function renderOrderTrackerCard(order) {
      if (!order) return '';
      const stages = [
        { label: 'Order Confirmed', desc: 'Order verified & queued' },
        { label: 'Studio Preparation', desc: 'Crafted, inspected & packed' },
        { label: 'In Transit', desc: 'Moving along carrier route' },
        { label: 'Delivered', desc: 'Arrived at destination' },
      ];
      const stageIdx = Math.max(0, Math.min(3, order.stageIndex || 0));
      const pct = ((stageIdx + 1) / stages.length) * 100;
      const checkpoints =
        order.checkpoints && order.checkpoints.length > 0
          ? order.checkpoints
          : [
              {
                title: 'Order confirmed',
                time: 'Just now',
                detail: 'Payment verified and order sent to studio bench.',
                location: 'Room26 Marketplace',
              },
            ];

      return `
        <section class="rounded-3xl bg-white border border-[#E6E4DD] p-6 sm:p-7 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="rounded-full bg-[#111111] text-white px-3 py-1 text-xs font-bold">
                  Order #${escapeHtml(order.id)}
                </span>
                <span class="rounded-full bg-[#F7F6F2] border border-[#E6E4DD] px-3 py-1 text-xs font-bold text-[#8C6A43]">
                  ${stages[stageIdx].label}
                </span>
                <span class="text-xs text-[#666666]">Tracking: ${escapeHtml(order.trackingCode || 'TRK-R26')}</span>
              </div>
              <h2 class="font-extrabold text-lg sm:text-xl text-[#111111]">
                Estimated Delivery: ${escapeHtml(order.estimatedDelivery || 'In 5–7 business days')}
              </h2>
              <p class="text-xs text-[#555555] mt-0.5">
                ${escapeHtml(order.shopName || 'Room26 Studio')} • Carrier: ${escapeHtml(order.carrier || 'Room26 Courier Network')}
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              ${
                stageIdx < 3
                  ? `<button type="button" onclick="advanceOrderStage('${escapeHtml(order.id)}')" class="rounded-full bg-[#111111] text-white px-4 py-2.5 text-xs font-bold hover:bg-[#2A2A2A] transition">
                       Simulate Next Stage
                     </button>`
                  : ''
              }
              ${
                stageIdx > 0
                  ? `<button type="button" onclick="resetOrderStage('${escapeHtml(order.id)}')" class="rounded-full bg-[#F7F6F2] border border-[#111111] text-[#111111] px-3.5 py-2.5 text-xs font-semibold hover:bg-[#ECEAE2] transition">
                       Restart Tracker
                     </button>`
                  : ''
              }
            </div>
          </div>

          <div class="w-full h-2.5 rounded-full bg-[#EFECE6] overflow-hidden">
            <div class="h-full rounded-full bg-[#111111] transition-all duration-300" style="width:${pct}%"></div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            ${stages.map((st, idx) => `
              <div class="rounded-2xl p-4 border ${
                idx === stageIdx
                  ? 'bg-[#F7F6F2] border-2 border-[#111111]'
                  : idx < stageIdx
                  ? 'bg-white border-[#8C6A43]'
                  : 'bg-[#FAF9F6] border-[#E6E4DD] opacity-65'
              }">
                <div class="flex items-center justify-between mb-2">
                  <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    idx <= stageIdx ? 'bg-[#111111] text-white' : 'bg-[#ECEAE2] text-[#666666]'
                  }">
                    ${idx <= stageIdx ? '✓' : idx + 1}
                  </span>
                  <span class="text-xs font-bold text-[#8C6A43]">Step 0${idx + 1}</span>
                </div>
                <p class="font-bold text-sm text-[#111111]">${st.label}</p>
                <p class="text-xs text-[#555555] mt-1">${st.desc}</p>
              </div>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 border-t border-[#EFECE6]">
            <div class="lg:col-span-7 space-y-2.5">
              <h3 class="font-extrabold text-sm text-[#111111]">Shipment Checkpoints</h3>
              ${checkpoints.map((cp) => `
                <div class="rounded-2xl bg-[#F7F6F2] p-4 space-y-1">
                  <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="font-bold text-[#111111]">${escapeHtml(cp.title)}</span>
                    <span class="text-[#666666]">${escapeHtml(cp.time)}</span>
                  </div>
                  <p class="text-xs text-[#444444]">${escapeHtml(cp.detail)}</p>
                  <p class="text-xs font-bold text-[#8C6A43]">${escapeHtml(cp.location)}</p>
                </div>
              `).join('')}
            </div>

            <div class="lg:col-span-5 rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] p-5 flex flex-col justify-between gap-4">
              <div class="space-y-1.5 text-xs sm:text-sm">
                <h3 class="font-extrabold text-sm text-[#111111]">Delivery &amp; Concierge</h3>
                <p class="text-[#333333]"><strong>Recipient:</strong> ${escapeHtml(order.recipient)}</p>
                <p class="text-[#333333]"><strong>Address:</strong> ${escapeHtml(order.deliveryAddress)}</p>
                <p class="text-[#333333]"><strong>Payment:</strong> ${escapeHtml(order.paymentMethodLabel)}</p>
                <p class="font-extrabold text-[#111111] pt-1">Total Paid: ${formatCurrency(order.total)}</p>
              </div>

              <div class="flex flex-wrap gap-2">
                <button
                  type="button"
                  onclick="state.accountTab='messages'; navigateTo('account');"
                  class="rounded-full bg-white border border-[#111111] text-[#111111] px-4 py-2 text-xs font-bold hover:bg-[#ECEAE2] transition"
                >
                  Message ${escapeHtml(order.shopName || 'Studio')}
                </button>
                <button
                  type="button"
                  onclick="downloadCheckoutReceipt('${escapeHtml(order.id)}')"
                  class="rounded-full bg-[#111111] text-white px-4 py-2 text-xs font-bold hover:bg-[#2A2A2A] transition"
                >
                  Receipt
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function ensureCheckoutHelpers() {
      state.checkoutStep = state.checkoutStep || 'cart';
      state.cartItems = state.cartItems || [];
      state.orders = state.orders || [];
      state.profile = state.profile || {
        name: 'Nadia Perera',
        email: 'nadia@room26.studio',
        address: '26 Galle Face Terrace, Colombo 03',
      };
      state.paymentConfig = state.paymentConfig || {
        method: 'card',
        cardholderName: 'Nadia Perera',
        cardNumber: '4532 8900 1234 4829',
        expiry: '09/28',
        cvv: '842',
      };
    }

    function checkCartPaymentReady() {
      ensureCheckoutHelpers();
      const p = state.paymentConfig;
      if (!p || !p.method) return false;
      if (p.method === 'cash') return true;
      if (p.method === 'card') {
        const digits = String(p.cardNumber || '').replace(/\s+/g, '');
        return (
          digits.length >= 13 &&
          digits.length <= 16 &&
          Boolean(String(p.cardholderName || '').trim()) &&
          /^(0[1-9]|1[0-2])\/\d{2}$/.test(String(p.expiry || '').trim()) &&
          /^\d{3,4}$/.test(String(p.cvv || '').trim())
        );
      }
      return false;
    }

    function proceedToCheckout() {
      ensureCheckoutHelpers();
      if (!state.isSignedIn) {
        if (typeof showToast === 'function') showToast('Please sign in before proceeding to checkout');
        if (typeof openAuthModal === 'function') openAuthModal();
        return;
      }
      if (!checkCartPaymentReady()) {
        if (typeof showToast === 'function') showToast('Please select a payment method and enter card details');
        state.accountTab = 'payment';
        navigateTo('account');
        return;
      }
      state.checkoutStep = 'checkout';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderApp();
    }

    function advanceOrderStage(orderId) {
      const stages = [
        { label: 'Order Confirmed', desc: 'Order verified & queued' },
        { label: 'Studio Preparation', desc: 'Crafted, inspected & packed' },
        { label: 'In Transit', desc: 'Moving along carrier route' },
        { label: 'Delivered', desc: 'Arrived at destination' },
      ];
      const ord = (state.orders || []).find((o) => o.id === orderId);
      if (!ord) return;
      ord.stageIndex = Math.min(stages.length - 1, (ord.stageIndex || 0) + 1);
      const stage = stages[ord.stageIndex];
      ord.checkpoints = ord.checkpoints || [];
      ord.checkpoints.unshift({
        title: stage.label,
        time: 'Just now',
        detail: stage.desc,
        location: ord.shopName || 'Room26 Studio',
      });
      if (typeof showToast === 'function') showToast(`Updated #${orderId} to ${stage.label}`);
      renderApp();
    }

    function resetOrderStage(orderId) {
      const ord = (state.orders || []).find((o) => o.id === orderId);
      if (!ord) return;
      ord.stageIndex = 0;
      ord.checkpoints = [
        {
          title: 'Order confirmed',
          time: 'Just now',
          detail: 'Payment verified and order sent to studio bench.',
          location: 'Room26 Marketplace',
        },
      ];
      if (typeof showToast === 'function') showToast(`Reset #${orderId} tracker to Step 01`);
      renderApp();
    }

    function confirmCheckoutOrder(e) {
      e.preventDefault();
      ensureCheckoutHelpers();
      if (!state.isSignedIn) {
        if (typeof openAuthModal === 'function') openAuthModal();
        return;
      }
      if (!checkCartPaymentReady()) {
        state.accountTab = 'payment';
        navigateTo('account');
        return;
      }

      const subtotal = state.cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
      const promo = state.promoCode && typeof PROMO_CODES !== 'undefined' ? PROMO_CODES[state.promoCode] : null;
      const discount = promo ? Math.round((subtotal * promo.discountPercent) / 100) : 0;
      const shipping = state.cartItems.length > 0 ? 14 : 0;
      const total = Math.max(0, subtotal - discount + shipping);

      const shopObj =
        typeof SHOPS !== 'undefined' && state.cartItems[0] && SHOPS[state.cartItems[0].shopId]
          ? SHOPS[state.cartItems[0].shopId]
          : { id: 'soto', name: 'Soto Joinery' };

      const newId = `R26-${Math.floor(91000 + Math.random() * 8999)}`;
      const cardLast4 = String(state.paymentConfig.cardNumber || '').replace(/\s+/g, '').slice(-4) || '4829';

      const newOrder = {
        id: newId,
        placedAt: 'Today',
        estimatedDelivery: 'In 5–7 business days',
        trackingCode: `TRK-${newId}`,
        carrier: 'Room26 Courier Network',
        stageIndex: 0,
        recipient: state.recipientName || state.profile.name,
        deliveryAddress: state.deliveryAddress || state.profile.address,
        paymentMethodLabel:
          state.paymentConfig.method === 'card'
            ? `Card ending in ${cardLast4}`
            : 'Cash on Delivery',
        shopId: shopObj.id,
        shopName: shopObj.name,
        total,
        checkpoints: [
          {
            title: 'Order confirmed',
            time: 'Just now',
            detail: 'Payment verified and order sent to studio bench.',
            location: 'Room26 Marketplace',
          },
        ],
      };

      state.orders.unshift(newOrder);
      state.selectedOrderId = newId;
      state.latestPlacedOrderId = newId;
      state.cartItems = [];
      state.checkoutStep = 'confirmed';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (typeof showToast === 'function') showToast(`Order #${newId} confirmed`);
      renderApp();
    }

    function downloadCheckoutReceipt(orderId) {
      const order = (state.orders || []).find((o) => o.id === orderId);
      if (!order) return;
      const lines = [
        'ROOM26 MARKETPLACE — ORDER RECEIPT',
        `Order ID: #${order.id}`,
        `Tracking: ${order.trackingCode}`,
        `Recipient: ${order.recipient}`,
        `Address: ${order.deliveryAddress}`,
        `Payment: ${order.paymentMethodLabel}`,
        `Total Paid: ${formatCurrency(order.total)}`,
      ].join('\n');

      const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Room26-Receipt-${order.id}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 500);
      if (typeof showToast === 'function') showToast(`Downloaded receipt for #${order.id}`);
    }

    function renderOrderTrackerCard(order) {
      if (!order) return '';
      const stages = [
        { label: 'Order Confirmed', desc: 'Order verified & queued' },
        { label: 'Studio Preparation', desc: 'Crafted, inspected & packed' },
        { label: 'In Transit', desc: 'Moving along carrier route' },
        { label: 'Delivered', desc: 'Arrived at destination' },
      ];
      const stageIdx = Math.max(0, Math.min(3, order.stageIndex || 0));
      const pct = ((stageIdx + 1) / stages.length) * 100;
      const checkpoints =
        order.checkpoints && order.checkpoints.length > 0
          ? order.checkpoints
          : [
              {
                title: 'Order confirmed',
                time: 'Just now',
                detail: 'Payment verified and order sent to studio bench.',
                location: 'Room26 Marketplace',
              },
            ];

      return `
        <section class="rounded-3xl bg-white border border-[#E6E4DD] p-6 sm:p-7 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="rounded-full bg-[#111111] text-white px-3 py-1 text-xs font-bold">
                  Order #${escapeHtml(order.id)}
                </span>
                <span class="rounded-full bg-[#F7F6F2] border border-[#E6E4DD] px-3 py-1 text-xs font-bold text-[#8C6A43]">
                  ${stages[stageIdx].label}
                </span>
                <span class="text-xs text-[#666666]">Tracking: ${escapeHtml(order.trackingCode || 'TRK-R26')}</span>
              </div>
              <h2 class="font-extrabold text-lg sm:text-xl text-[#111111]">
                Estimated Delivery: ${escapeHtml(order.estimatedDelivery || 'In 5–7 business days')}
              </h2>
              <p class="text-xs text-[#555555] mt-0.5">
                ${escapeHtml(order.shopName || 'Room26 Studio')} • Carrier: ${escapeHtml(order.carrier || 'Room26 Courier Network')}
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              ${
                stageIdx < 3
                  ? `<button type="button" onclick="advanceOrderStage('${escapeHtml(order.id)}')" class="rounded-full bg-[#111111] text-white px-4 py-2.5 text-xs font-bold hover:bg-[#2A2A2A] transition">
                       Simulate Next Stage
                     </button>`
                  : ''
              }
              ${
                stageIdx > 0
                  ? `<button type="button" onclick="resetOrderStage('${escapeHtml(order.id)}')" class="rounded-full bg-[#F7F6F2] border border-[#111111] text-[#111111] px-3.5 py-2.5 text-xs font-semibold hover:bg-[#ECEAE2] transition">
                       Restart Tracker
                     </button>`
                  : ''
              }
            </div>
          </div>

          <div class="w-full h-2.5 rounded-full bg-[#EFECE6] overflow-hidden">
            <div class="h-full rounded-full bg-[#111111] transition-all duration-300" style="width:${pct}%"></div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            ${stages.map((st, idx) => `
              <div class="rounded-2xl p-4 border ${
                idx === stageIdx
                  ? 'bg-[#F7F6F2] border-2 border-[#111111]'
                  : idx < stageIdx
                  ? 'bg-white border-[#8C6A43]'
                  : 'bg-[#FAF9F6] border-[#E6E4DD] opacity-65'
              }">
                <div class="flex items-center justify-between mb-2">
                  <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    idx <= stageIdx ? 'bg-[#111111] text-white' : 'bg-[#ECEAE2] text-[#666666]'
                  }">
                    ${idx <= stageIdx ? '✓' : idx + 1}
                  </span>
                  <span class="text-xs font-bold text-[#8C6A43]">Step 0${idx + 1}</span>
                </div>
                <p class="font-bold text-sm text-[#111111]">${st.label}</p>
                <p class="text-xs text-[#555555] mt-1">${st.desc}</p>
              </div>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 border-t border-[#EFECE6]">
            <div class="lg:col-span-7 space-y-2.5">
              <h3 class="font-extrabold text-sm text-[#111111]">Shipment Checkpoints</h3>
              ${checkpoints.map((cp) => `
                <div class="rounded-2xl bg-[#F7F6F2] p-4 space-y-1">
                  <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="font-bold text-[#111111]">${escapeHtml(cp.title)}</span>
                    <span class="text-[#666666]">${escapeHtml(cp.time)}</span>
                  </div>
                  <p class="text-xs text-[#444444]">${escapeHtml(cp.detail)}</p>
                  <p class="text-xs font-bold text-[#8C6A43]">${escapeHtml(cp.location)}</p>
                </div>
              `).join('')}
            </div>

            <div class="lg:col-span-5 rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] p-5 flex flex-col justify-between gap-4">
              <div class="space-y-1.5 text-xs sm:text-sm">
                <h3 class="font-extrabold text-sm text-[#111111]">Delivery &amp; Concierge</h3>
                <p class="text-[#333333]"><strong>Recipient:</strong> ${escapeHtml(order.recipient)}</p>
                <p class="text-[#333333]"><strong>Address:</strong> ${escapeHtml(order.deliveryAddress)}</p>
                <p class="text-[#333333]"><strong>Payment:</strong> ${escapeHtml(order.paymentMethodLabel)}</p>
                <p class="font-extrabold text-[#111111] pt-1">Total Paid: ${formatCurrency(order.total)}</p>
              </div>

              <div class="flex flex-wrap gap-2">
                <button
                  type="button"
                  onclick="state.accountTab='messages'; navigateTo('account');"
                  class="rounded-full bg-white border border-[#111111] text-[#111111] px-4 py-2 text-xs font-bold hover:bg-[#ECEAE2] transition"
                >
                  Message ${escapeHtml(order.shopName || 'Studio')}
                </button>
                <button
                  type="button"
                  onclick="downloadCheckoutReceipt('${escapeHtml(order.id)}')"
                  class="rounded-full bg-[#111111] text-white px-4 py-2 text-xs font-bold hover:bg-[#2A2A2A] transition"
                >
                  Receipt
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function renderCartView() {
      ensureCheckoutHelpers();

      if (state.checkoutStep === 'confirmed' && state.latestPlacedOrderId) {
        const order = state.orders.find((o) => o.id === state.latestPlacedOrderId) || state.orders[0];
        return `
          <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <div class="rounded-3xl bg-[#F7F6F2] border border-[#E6E4DD] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <p class="text-xs font-extrabold uppercase tracking-wider text-[#8C6A43]">✓ ORDER CONFIRMED</p>
                <h1 class="text-xl sm:text-2xl font-extrabold text-[#111111]">Thank you — your order tracker is live below</h1>
              </div>
              <div class="flex flex-wrap items-center gap-2.5">
  <button
    type="button"
    onclick="state.checkoutStep='cart'; renderApp();"
    class="rounded-full bg-white border border-[#111111] text-[#111111] px-4 py-2.5 text-xs font-bold hover:bg-[#ECEAE2] transition"
  >
    ← Shopping Cart
  </button>
  <button
    type="button"
    onclick="state.accountTab='tracking'; navigateTo('account');"
    class="rounded-full bg-[#111111] text-white px-5 py-2.5 text-xs font-bold hover:bg-[#2A2A2A] transition"
  >
    Open My Account Tracker
  </button>
</div>

            </div>
            ${renderOrderTrackerCard(order)}
          </div>
        `;
      }

      const subtotal = state.cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
      const promo = state.promoCode && typeof PROMO_CODES !== 'undefined' ? PROMO_CODES[state.promoCode] : null;
      const discount = promo ? Math.round((subtotal * promo.discountPercent) / 100) : 0;
      const shipping = state.cartItems.length > 0 ? 14 : 0;
      const total = Math.max(0, subtotal - discount + shipping);
      const payReady = checkCartPaymentReady();
      const cardLast4 = String(state.paymentConfig.cardNumber || '').replace(/\s+/g, '').slice(-4) || '4829';

      if (state.checkoutStep === 'checkout' && state.cartItems.length > 0) {
        return `
          <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h1 class="font-extrabold text-[#111111] text-2xl sm:text-3xl">Checkout &amp; Order Confirmation</h1>
              <button
                type="button"
                onclick="state.checkoutStep='cart'; renderApp();"
                class="rounded-full bg-[#F7F6F2] border border-[#E6E4DD] hover:border-[#111111] px-4 py-2 text-xs font-bold text-[#111111]"
              >
                ← Back to Cart
              </button>
            </div>

            <div class="rounded-3xl bg-[#F7F6F2] border border-[#E6E4DD] p-4 sm:p-5 flex flex-wrap items-center gap-2.5 text-xs">
              <span class="rounded-full bg-emerald-900 text-white px-3.5 py-1.5 font-bold">Signed In</span>
              <span class="rounded-full bg-[#111111] text-white px-3.5 py-1.5 font-bold">
                ${state.paymentConfig.method === 'card' ? `Card Ready (•••• ${cardLast4})` : 'Cash on Delivery Ready'}
              </span>
            </div>

            <form onsubmit="confirmCheckoutOrder(event)" class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              <div class="lg:col-span-7 rounded-3xl bg-white border border-[#E6E4DD] p-6 sm:p-7 space-y-5">
                <h2 class="font-extrabold text-lg text-[#111111]">Delivery &amp; Payment Verification</h2>

                <div class="space-y-4">
                  <div>
                    <label class="block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5">Recipient Full Name</label>
                    <input
                      type="text"
                      required
                      value="${escapeHtml(state.recipientName || state.profile.name)}"
                      oninput="state.recipientName=this.value"
                      class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-3 text-sm text-[#111111]"
                    />
                  </div>

                  <div>
                    <label class="block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5">Delivery Address</label>
                    <input
                      type="text"
                      required
                      value="${escapeHtml(state.deliveryAddress || state.profile.address)}"
                      oninput="state.deliveryAddress=this.value"
                      class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-3 text-sm text-[#111111]"
                    />
                  </div>
                </div>

                <div class="rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] p-4 flex items-center justify-between gap-3">
                  <div class="text-xs sm:text-sm">
                    <p class="font-bold text-[#111111]">Selected Payment Method</p>
                    <p class="text-[#555555] mt-0.5">
                      ${
                        state.paymentConfig.method === 'card'
                          ? `Card Payment • ${escapeHtml(state.paymentConfig.cardholderName)} (•••• ${cardLast4})`
                          : 'Cash on Delivery (Pay cash upon delivery)'
                      }
                    </p>
                  </div>
                  <button
                    type="button"
                    onclick="state.accountTab='payment'; navigateTo('account');"
                    class="rounded-full bg-white border border-[#111111] px-4 py-1.5 text-xs font-bold text-[#111111] hover:bg-[#ECEAE2] shrink-0"
                  >
                    Edit Payment
                  </button>
                </div>

                <button
                  type="submit"
                  class="w-full rounded-full bg-[#111111] text-white py-3.5 text-sm font-bold hover:bg-[#2A2A2A] transition"
                >
                  Confirm &amp; Place Order — ${formatCurrency(total)}
                </button>
              </div>

              <aside class="lg:col-span-5 rounded-3xl bg-[#F7F6F2] border border-[#E6E4DD] p-6 space-y-4">
                <h2 class="font-extrabold text-base text-[#111111]">
                  Items in Order (${state.cartItems.reduce((s, i) => s + i.qty, 0)})
                </h2>
                <div class="space-y-2.5 text-xs sm:text-sm">
                  ${state.cartItems.map((item) => `
                    <div class="flex items-center justify-between gap-3">
                      <span class="text-[#333333]">${escapeHtml(item.title)} (${escapeHtml(item.finish)}) × ${item.qty}</span>
                      <span class="font-bold text-[#111111] tabular-nums">${formatCurrency(item.price * item.qty)}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="pt-3 border-t border-[#E6E4DD] flex items-center justify-between font-extrabold text-base text-[#111111]">
                  <span>Total</span>
                  <span class="tabular-nums">${formatCurrency(total)}</span>
                </div>
              </aside>
            </form>
          </div>
        `;
      }

      return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <h1 class="font-extrabold text-[#111111] text-2xl sm:text-3xl">Shopping Cart</h1>

          <div class="rounded-3xl bg-[#F7F6F2] border border-[#E6E4DD] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="rounded-full px-3 py-1 font-bold ${state.isSignedIn ? 'bg-emerald-900 text-white' : 'bg-amber-100 text-amber-950'}">
                ${state.isSignedIn ? 'Signed In ✓' : 'Sign In Required'}
              </span>
              <span class="rounded-full px-3 py-1 font-bold ${payReady ? 'bg-[#111111] text-white' : 'bg-amber-100 text-amber-950'}">
                ${payReady ? (state.paymentConfig.method === 'card' ? `Card Ready (•••• ${cardLast4})` : 'Cash on Delivery Ready') : 'Payment Method Needed'}
              </span>
            </div>
            <div class="flex gap-2">
              ${!state.isSignedIn ? `<button type="button" onclick="if(typeof openAuthModal==='function') openAuthModal();" class="rounded-full bg-[#111111] text-white px-4 py-2 text-xs font-bold">Sign In</button>` : ''}
              <button type="button" onclick="if(!state.isSignedIn && typeof openAuthModal==='function'){openAuthModal();}else{state.accountTab='payment'; navigateTo('account');}" class="rounded-full bg-white border border-[#111111] text-[#111111] px-4 py-2 text-xs font-bold">
                Payment Settings
              </button>
            </div>
          </div>

          ${
            state.cartItems.length === 0
              ? `<div class="rounded-3xl bg-[#F7F6F2] border border-[#E6E4DD] p-10 text-center space-y-4">
                   <p class="font-bold text-lg text-[#111111]">Your shopping cart is empty</p>
                   <button type="button" onclick="navigateTo('discover')" class="rounded-full bg-[#111111] text-white px-6 py-3 text-sm font-bold">Explore Catalog</button>
                 </div>`
              : `<div class="grid grid-cols-1 lg:grid-cols-12 gap-7">
                   <div class="lg:col-span-8 space-y-4">
                     ${state.cartItems.map((item) => `
                       <div class="rounded-3xl bg-white border border-[#E6E4DD] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                         <div class="flex items-center gap-4">
                           <img src="${escapeHtml(item.image)}" onerror="this.src='${typeof FALLBACK_IMG !== 'undefined' ? FALLBACK_IMG : ''}'" alt="${escapeHtml(item.title)}" class="w-20 h-20 rounded-2xl object-cover bg-[#ECEAE2]" />
                           <div>
                             <p class="font-bold text-[#111111]">${escapeHtml(item.title)}</p>
                             <p class="text-xs text-[#666666]">Finish: ${escapeHtml(item.finish)}</p>
                             ${item.personalization ? `<p class="text-xs text-[#8C6A43] font-semibold">Note: ${escapeHtml(item.personalization)}</p>` : ''}
                             <p class="font-extrabold text-sm text-[#111111] mt-1">${formatCurrency(item.price * item.qty)}</p>
                           </div>
                         </div>
                         <div class="flex items-center gap-2 self-end sm:self-center">
                           <button type="button" onclick="updateCartQty('${escapeHtml(item.lineId)}', ${item.qty - 1})" class="w-9 h-9 rounded-full bg-[#F7F6F2] border border-[#E6E4DD] font-bold !min-h-0">−</button>
                           <span class="w-8 text-center font-bold text-sm">${item.qty}</span>
                           <button type="button" onclick="updateCartQty('${escapeHtml(item.lineId)}', ${item.qty + 1})" class="w-9 h-9 rounded-full bg-[#F7F6F2] border border-[#E6E4DD] font-bold !min-h-0">+</button>
                         </div>
                       </div>
                     `).join('')}
                   </div>

                   <aside class="lg:col-span-4 rounded-3xl bg-[#F7F6F2] border border-[#E6E4DD] p-6 space-y-4 h-fit">
                     <h2 class="font-extrabold text-lg text-[#111111]">Order Summary</h2>
                     <div class="flex gap-2">
                       <input id="promo-field" type="text" value="${escapeHtml(state.promoCode || '')}" placeholder="Promo (ROOM26)" class="flex-1 rounded-full bg-white border border-[#E6E4DD] px-4 py-2 text-xs font-semibold" />
                       <button type="button" onclick="if(typeof applyPromo==='function') applyPromo(document.getElementById('promo-field').value)" class="rounded-full bg-white border border-[#111111] px-4 py-2 text-xs font-bold">Apply</button>
                     </div>
                     <div class="space-y-2 text-xs sm:text-sm border-t border-[#E6E4DD] pt-4">
                       <div class="flex justify-between"><span>Subtotal</span><span class="font-bold">${formatCurrency(subtotal)}</span></div>
                       ${discount > 0 ? `<div class="flex justify-between text-[#8C6A43] font-bold"><span>Promo (${state.promoCode})</span><span>-${formatCurrency(discount)}</span></div>` : ''}
                       <div class="flex justify-between"><span>Shipping</span><span class="font-bold">${formatCurrency(shipping)}</span></div>
                       <div class="flex justify-between font-extrabold text-base pt-2 border-t border-[#E6E4DD]"><span>Total</span><span>${formatCurrency(total)}</span></div>
                     </div>
                     <button type="button" onclick="proceedToCheckout()" class="w-full rounded-full bg-[#111111] text-white py-3.5 text-sm font-bold hover:bg-[#2A2A2A] transition">
                       Proceed to Checkout
                     </button>
                   </aside>
                 </div>`
          }
        </div>
      `;
    }

 const SAFE_TEST_CARDS = [
      '4000000000000002',
      '4242424242424242',
      '5555555555554444',
      '378282246310005',
      '0000000000000000',
    ];

    function passesLuhnCheck(digits) {
      let sum = 0;
      let shouldDouble = false;
      for (let i = digits.length - 1; i >= 0; i--) {
        let d = parseInt(digits.charAt(i), 10);
        if (shouldDouble) {
          d *= 2;
          if (d > 9) d -= 9;
        }
        sum += d;
        shouldDouble = !shouldDouble;
      }
      return sum % 10 === 0;
    }

    function isRealWorkingCardNumber(rawNumber) {
      const digits = String(rawNumber || '').replace(/\D/g, '');
      if (digits.length < 13 || digits.length > 16) return false;
      if (SAFE_TEST_CARDS.includes(digits)) return false;

      const isLiveNetworkPrefix =
        /^4\d{12}(\d{3})?$/.test(digits) ||
        /^(5[1-5]\d{14}|2(22[1-9]|2[3-9]\d|[3-6]\d{2}|7[01]\d|720)\d{12})$/.test(digits) ||
        /^3[47]\d{13}$/.test(digits) ||
        /^6(?:011|5\d{2})\d{12}$/.test(digits);

      return isLiveNetworkPrefix && passesLuhnCheck(digits);
    }

    function formatCardNumberSafe(raw) {
      const digits = String(raw || '').replace(/\D/g, '').slice(0, 16);
      return digits.replace(/(.{4})/g, '$1 ').trim();
    }

    function handleCardNumberInput(rawValue) {
      const formatted = formatCardNumberSafe(rawValue);
      const digits = formatted.replace(/\D/g, '');

      if (isRealWorkingCardNumber(digits)) {
        // Block and immediately clear any real working card number
        state.paymentConfig.cardNumber = '';
        state.paymentConfig.cvv = '';
        state.paymentNotice = {
          type: 'blocked',
          text: 'This is a testing website — real working card details are blocked and will never be used or stored, and no actual payment will happen. Use demo card 4000 0000 0000 0002 or Cash on Delivery.',
        };
        renderApp();
        if (typeof showToast === 'function') {
          showToast('Testing website: Real card details blocked — no payment happens.');
        }
        return;
      }

      state.paymentConfig.cardNumber = formatted;
      state.paymentNotice = {
        type: 'info',
        text: 'This is a testing website — no card details are used or stored, and no actual payment will happen.',
      };
      renderApp();
    }

    function handleSavePaymentMethod() {
      const pay = state.paymentConfig;
      if (pay.method === 'card') {
        const digits = String(pay.cardNumber || '').replace(/\D/g, '');

        if (isRealWorkingCardNumber(digits)) {
          state.paymentConfig.cardNumber = '';
          state.paymentConfig.cvv = '';
          state.paymentNotice = {
            type: 'blocked',
            text: 'This is a testing website — real working card details are blocked and will never be used or stored, and no actual payment will happen.',
          };
          renderApp();
          if (typeof showToast === 'function') {
            showToast('Testing website: Real card blocked — no payment occurs.');
          }
          return;
        }

        if (digits.length < 13) {
          state.paymentNotice = {
            type: 'info',
            text: 'This is a testing website — no card details are used or stored, and no actual payment will happen. Click "Fill Safe Demo Card" to simulate card checkout.',
          };
          renderApp();
          return;
        }
      }

      state.paymentNotice = {
        type: 'info',
        text: 'This is a testing website — no card details are used or stored, and no actual payment will happen.',
      };
      renderApp();
      if (typeof showToast === 'function') {
        showToast('Testing mode: Preferences updated — no real payment happens.');
      }
    }

    function handleSaveShopperProfile() {
      state.recipientName = state.profile.name;
      state.deliveryAddress = state.profile.address;
      if (state.paymentConfig) {
        state.paymentConfig.cardholderName = state.profile.name;
      }
      try {
        localStorage.setItem(
          'room26_shopper_account',
          JSON.stringify({ profile: state.profile })
        );
      } catch (err) {
        // Ignore storage errors
      }
      if (typeof showToast === 'function') {
        showToast(`Saved profile & address for ${state.profile.name}`);
      }
      renderApp();
    }

    function formatExpiryLive(raw) {
      const digits = String(raw || '').replace(/\D/g, '').slice(0, 4);
      if (digits.length <= 2) return digits;
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }

    function updatePaymentPreviewLive() {
      const pay = state.paymentConfig || {};
      const numEl = document.getElementById('preview-card-number');
      const nameEl = document.getElementById('preview-card-holder');
      const expEl = document.getElementById('preview-card-expiry');

      if (numEl) {
        numEl.textContent = pay.cardNumber || '4000 0000 0000 0002';
      }
      if (nameEl) {
        nameEl.textContent = pay.cardholderName || (state.profile && state.profile.name) || 'Shopper';
      }
      if (expEl) {
        expEl.textContent = `EXP ${pay.expiry || '09/28'}`;
      }
    }

    function handleCardNumberTyping(inputEl) {
      const formatted = formatCardNumberSafe(inputEl.value);
      const digits = formatted.replace(/\D/g, '');

      if (typeof isRealWorkingCardNumber === 'function' && isRealWorkingCardNumber(digits)) {
        state.paymentConfig.cardNumber = '';
        state.paymentConfig.cvv = '';
        state.paymentNotice = {
          type: 'blocked',
          text: 'This is a testing website — real working card details are blocked and will never be used or stored, and no actual payment will happen. Use demo card 4000 0000 0000 0002 or Cash on Delivery.',
        };
        if (typeof showToast === 'function') {
          showToast('Testing website: Real card details blocked — no payment happens.');
        }
        renderApp();
        return;
      }

      state.paymentConfig.cardNumber = formatted;
      if (inputEl.value !== formatted) {
        inputEl.value = formatted;
      }
      state.paymentNotice = {
        type: 'info',
        text: 'This is a testing website — no card details are used or stored, and no actual payment will happen.',
      };
      updatePaymentPreviewLive();
    }

    function handleExpiryTyping(inputEl) {
      const formatted = formatExpiryLive(inputEl.value);
      state.paymentConfig.expiry = formatted;
      if (inputEl.value !== formatted) {
        inputEl.value = formatted;
      }
      updatePaymentPreviewLive();
    }

    function handleCvvTyping(inputEl) {
      const digitsOnly = String(inputEl.value || '').replace(/\D/g, '').slice(0, 4);
      state.paymentConfig.cvv = digitsOnly;
      if (inputEl.value !== digitsOnly) {
        inputEl.value = digitsOnly;
      }
    }


    function renderAccountView() {
      state.profile = state.profile || {
        name: 'Shopper',
        email: 'shopper@room26.studio',
        address: 'Enter your delivery address',
      };
      state.paymentConfig = state.paymentConfig || {
        method: 'card',
        cardholderName: state.profile.name,
        cardNumber: '4000 0000 0000 0002',
        expiry: '09/28',
        cvv: '000',
      };
      state.orders = state.orders || [];
      state.accountTab = state.accountTab || 'tracking';

      if (!state.isSignedIn) {
        return `
          <div class="max-w-xl mx-auto px-4 py-14 text-center space-y-4">
            <h1 class="text-2xl font-extrabold text-[#111111]">Sign In to View My Account</h1>
            <p class="text-sm text-[#666666]">
              Sign in or create an account to manage your profile, delivery address, orders, and testing payment preferences.
            </p>
            <div class="flex justify-center gap-3">
              <button type="button" onclick="openAuthModal('signin')" class="rounded-full bg-[#111111] text-white px-6 py-3 text-sm font-bold">
                Sign In
              </button>
              <button type="button" onclick="openAuthModal('register')" class="rounded-full bg-[#F7F6F2] border border-[#111111] text-[#111111] px-6 py-3 text-sm font-bold">
                Create Account
              </button>
            </div>
          </div>
        `;
      }

      const stages = [
        { label: 'Order Confirmed', desc: 'Order verified & queued' },
        { label: 'Studio Preparation', desc: 'Crafted, inspected & packed' },
        { label: 'In Transit', desc: 'Moving along carrier route' },
        { label: 'Delivered', desc: 'Arrived at destination' },
      ];

      const tab = state.accountTab;
      const pay = state.paymentConfig;
      const trackedOrder = state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[0] || null;
      const notice = state.paymentNotice || {
        type: 'info',
        text: 'Notice: This is a testing website — no card details are used or stored, and no actual payment will happen.',
      };

      const tabBtn = (id, label) => `
        <button
          type="button"
          onclick="state.accountTab = '${id}'; renderApp();"
          class="rounded-full font-bold px-4 py-2 text-xs sm:text-sm border transition ${
            tab === id
              ? 'bg-[#111111] text-white border-[#111111]'
              : 'bg-white text-[#111111] border-[#E6E4DD] hover:border-[#111111]'
          }"
        >
          ${label}
        </button>
      `;

      let tabContent = '';

      if (tab === 'tracking') {
        const stageIdx = trackedOrder ? Math.max(0, Math.min(3, trackedOrder.stageIndex || 0)) : 0;
        const pct = ((stageIdx + 1) / stages.length) * 100;

        tabContent = `
          <div class="space-y-4">
            ${
              trackedOrder
                ? `
                  <section class="rounded-3xl bg-white border border-[#E6E4DD] p-6 space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div class="flex flex-wrap items-center gap-2 mb-1">
                          <span class="rounded-full bg-[#111111] text-white px-3 py-1 text-xs font-bold">Order #${escapeHtml(trackedOrder.id)}</span>
                          <span class="rounded-full bg-[#F7F6F2] border border-[#E6E4DD] px-3 py-1 text-xs font-bold text-[#8C6A43]">${stages[stageIdx].label}</span>
                        </div>
                        <h2 class="font-extrabold text-lg text-[#111111]">Estimated Delivery: ${escapeHtml(trackedOrder.estimatedDelivery || 'In 5–7 business days')}</h2>
                      </div>
                      <div class="flex flex-wrap gap-2">
                        ${
                          stageIdx < 3
                            ? `<button type="button" onclick="const o = state.orders.find(x => x.id === '${escapeHtml(trackedOrder.id)}'); if(o){ o.stageIndex = (o.stageIndex || 0) + 1; renderApp(); }" class="rounded-full bg-[#111111] text-white px-4 py-2 text-xs font-bold">Simulate Next Stage</button>`
                            : ''
                        }
                        ${
                          stageIdx > 0
                            ? `<button type="button" onclick="const o = state.orders.find(x => x.id === '${escapeHtml(trackedOrder.id)}'); if(o){ o.stageIndex = 0; renderApp(); }" class="rounded-full bg-[#F7F6F2] border border-[#111111] text-[#111111] px-3.5 py-2 text-xs font-semibold">Restart Tracker</button>`
                            : ''
                        }
                      </div>
                    </div>

                    <div class="w-full h-2.5 rounded-full bg-[#EFECE6] overflow-hidden">
                      <div class="h-full rounded-full bg-[#111111] transition-all duration-300" style="width:${pct}%"></div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      ${stages.map((st, idx) => `
                        <div class="rounded-2xl p-4 border ${
                          idx === stageIdx
                            ? 'bg-[#F7F6F2] border-2 border-[#111111]'
                            : idx < stageIdx
                            ? 'bg-white border-[#8C6A43]'
                            : 'bg-[#FAF9F6] border-[#E6E4DD] opacity-70'
                        }">
                          <p class="text-xs font-bold text-[#8C6A43]">Step 0${idx + 1}</p>
                          <p class="font-bold text-sm text-[#111111]">${st.label}</p>
                          <p class="text-xs text-[#555555] mt-1">${st.desc}</p>
                        </div>
                      `).join('')}
                    </div>

                    <div class="rounded-2xl bg-[#F7F6F2] p-4 text-xs sm:text-sm space-y-1">
                      <p><strong>Recipient:</strong> ${escapeHtml(state.profile.name)}</p>
                      <p><strong>Address:</strong> ${escapeHtml(state.profile.address)}</p>
                      <p><strong>Total:</strong> ${formatCurrency(trackedOrder.total || 0)}</p>
                    </div>
                  </section>
                `
                : '<p class="text-sm text-[#666666]">No orders yet. Place an order from your cart to track it here.</p>'
            }
          </div>
        `;
      } else if (tab === 'payment') {
        tabContent = `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div class="lg:col-span-7 rounded-3xl bg-white border border-[#E6E4DD] p-6 sm:p-7 space-y-5">
              <h2 class="font-extrabold text-xl text-[#111111]">Payment Method (Testing Mode)</h2>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onclick="state.paymentConfig.method = 'card'; renderApp();"
                  class="rounded-2xl p-4 text-left border-2 transition ${
                    pay.method === 'card'
                      ? 'bg-[#F7F6F2] border-[#111111]'
                      : 'bg-white border-[#E6E4DD] hover:border-[#111111]'
                  }"
                >
                  <p class="font-bold text-sm text-[#111111]">Demo Card Simulation</p>
                  <p class="text-xs text-[#666666] mt-0.5">Test numbers only — no real charge</p>
                </button>

                <button
                  type="button"
                  onclick="state.paymentConfig.method = 'cash'; renderApp();"
                  class="rounded-2xl p-4 text-left border-2 transition ${
                    pay.method === 'cash'
                      ? 'bg-[#F7F6F2] border-[#111111]'
                      : 'bg-white border-[#E6E4DD] hover:border-[#111111]'
                  }"
                >
                  <p class="font-bold text-sm text-[#111111]">Cash on Delivery</p>
                  <p class="text-xs text-[#666666] mt-0.5">Simulated courier payment</p>
                </button>
              </div>

              ${
                pay.method === 'card'
                  ? `
                     <div class="space-y-4 pt-1">
                      <div>
                        <label for="pay-holder-input" class="block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5">
                          Cardholder Name
                        </label>
                        <input
                          id="pay-holder-input"
                          type="text"
                          maxLength="60"
                          value="${escapeHtml(pay.cardholderName)}"
                          oninput="state.paymentConfig.cardholderName = this.value; updatePaymentPreviewLive();"
                          placeholder="Full name"
                          class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-3 text-sm text-[#111111]"
                        />
                      </div>

                      <div>
                        <label for="pay-card-input" class="block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5">
                          Demo Card Number (Up to 16 Digits — Real Cards Blocked)
                        </label>
                        <input
                          id="pay-card-input"
                          type="text"
                          inputMode="numeric"
                          maxLength="19"
                          value="${escapeHtml(pay.cardNumber)}"
                          oninput="handleCardNumberTyping(this)"
                          placeholder="4000 0000 0000 0002"
                          class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-3 text-sm text-[#111111] tabular-nums"
                        />
                      </div>

                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label for="pay-expiry-input" class="block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5">
                            Expiration (MM/YY)
                          </label>
                          <input
                            id="pay-expiry-input"
                            type="text"
                            inputMode="numeric"
                            maxLength="5"
                            value="${escapeHtml(pay.expiry)}"
                            oninput="handleExpiryTyping(this)"
                            placeholder="09/28"
                            class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-3 text-sm text-[#111111] tabular-nums"
                          />
                        </div>

                        <div>
                          <label for="pay-cvv-input" class="block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5">
                            Demo CVV (3–4 Digits)
                          </label>
                          <input
                            id="pay-cvv-input"
                            type="text"
                            inputMode="numeric"
                            maxLength="4"
                            value="${escapeHtml(pay.cvv)}"
                            oninput="handleCvvTyping(this)"
                            placeholder="000"
                            class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-3 text-sm text-[#111111] tabular-nums"
                          />
                        </div>
                      </div>
                    </div>                  `
                  : `
                    <div class="rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] p-4 text-xs sm:text-sm text-[#444444]">
                      Cash on Delivery is selected for your test order simulation.
                    </div>
                  `
              }

              <!-- Testing Website Disclaimer Banner -->
              <div class="rounded-2xl p-4 text-xs sm:text-sm font-semibold border ${
                notice.type === 'blocked'
                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                  : 'bg-[#F7F6F2] border-[#E6E4DD] text-[#333333]'
              }">
                ${escapeHtml(notice.text)}
              </div>

              <div class="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onclick="handleSavePaymentMethod()"
                  class="rounded-full bg-[#111111] text-white px-6 py-3 text-xs sm:text-sm font-bold hover:bg-[#2A2A2A] transition"
                >
                  Save Payment Method
                </button>
                <button
                  type="button"
                  onclick="state.paymentConfig.method='card'; state.paymentConfig.cardNumber='4000 0000 0000 0002'; state.paymentConfig.expiry='09/28'; state.paymentConfig.cvv='000'; handleSavePaymentMethod();"
                  class="rounded-full bg-[#F7F6F2] border border-[#111111] text-[#111111] px-4 py-3 text-xs font-bold hover:bg-[#ECEAE2] transition"
                >
                  Fill Safe Demo Card
                </button>
              </div>
            </div>

            <div class="lg:col-span-5 rounded-3xl bg-[#111111] text-white p-6 sm:p-8 flex flex-col justify-between min-h-[260px] shadow-sm">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-widest text-[#D8B48A]">
                  Room26 Testing Preview
                </span>
                <span class="rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider">
                  ${pay.method === 'card' ? 'DEMO CARD' : 'CASH'}
                </span>
              </div>

              ${
                pay.method === 'card'
                  ? `
                    <div class="space-y-3 pt-10">
                      <p id="preview-card-number" class="text-lg sm:text-2xl font-extrabold tracking-widest tabular-nums text-white">
                        ${escapeHtml(pay.cardNumber || '4000 0000 0000 0002')}
                      </p>
                      <div class="flex items-center justify-between gap-4 text-xs text-white/80">
                        <span id="preview-card-holder" class="truncate font-medium">${escapeHtml(pay.cardholderName || state.profile.name)}</span>
                        <span id="preview-card-expiry" class="shrink-0 font-semibold tabular-nums">EXP ${escapeHtml(pay.expiry || '09/28')}</span>
                      </div>
                    </div>
                  `
                  : `
                    <div class="space-y-1.5 pt-10">
                      <p class="text-xl font-extrabold text-white">Cash on Delivery</p>
                      <p class="text-xs text-white/75">Testing simulation — no actual payment occurs.</p>
                    </div>
                  `
              }
            </div>

          </div>
        `;
      } else {
        tabContent = `
          <div class="max-w-2xl rounded-3xl bg-white border border-[#E6E4DD] p-6 space-y-4">
            <h2 class="font-extrabold text-lg text-[#111111]">Profile &amp; Default Delivery Address</h2>
            <div>
              <label class="block text-xs font-bold uppercase text-[#555555] mb-1">Full Name</label>
              <input
                type="text"
                value="${escapeHtml(state.profile.name)}"
                oninput="state.profile.name = this.value; state.recipientName = this.value;"
                class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-bold uppercase text-[#555555] mb-1">Email Address</label>
              <input
                type="email"
                value="${escapeHtml(state.profile.email)}"
                oninput="state.profile.email = this.value;"
                class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-bold uppercase text-[#555555] mb-1">Default Shipping Address</label>
              <input
                type="text"
                value="${escapeHtml(state.profile.address)}"
                oninput="state.profile.address = this.value; state.deliveryAddress = this.value;"
                class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm"
              />
            </div>
            <button
              type="button"
              onclick="handleSaveShopperProfile()"
              class="rounded-full bg-[#111111] text-white px-6 py-3 text-sm font-bold"
            >
              Save Profile &amp; Address
            </button>
          </div>
        `;
      }

      return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="font-extrabold text-[#111111] text-2xl sm:text-3xl">My Account</h1>
              <p class="text-[#666666] text-sm">
                ${escapeHtml(state.profile.name)} • ${escapeHtml(state.profile.email)}
              </p>
            </div>
            <button
              type="button"
              onclick="state.isSignedIn = false; navigateTo('home'); if(typeof showToast==='function') showToast('Signed out to Guest Mode');"
              class="rounded-full bg-white border border-[#111111] text-[#111111] font-bold px-4 py-2 text-xs hover:bg-[#F7F6F2] transition"
            >
              Sign Out
            </button>
          </div>

          <div class="flex flex-wrap gap-2">
            ${tabBtn('tracking', 'Order Tracking')}
            ${tabBtn('payment', 'Payment Methods')}
            ${tabBtn('profile', 'Profile & Address')}
          </div>

          ${tabContent}
        </div>
      `;
    }
    function renderDealsView() {
      const discounted = CATALOG.filter((p) => Boolean(p.compareAtPrice)).slice(0, 8);
      return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
          <div class="rounded-3xl bg-[#111111] text-white p-6 sm:p-10 space-y-2">
            <h1 class="font-extrabold text-2xl sm:text-4xl">Studio Promotions &amp; Discounted Pieces</h1>
            <p class="text-sm text-white/80">Apply a promotional code to your cart or shop marked-down studio editions.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            ${Object.values(PROMO_CODES).map((p) => `
              <div class="rounded-3xl bg-[#F7F6F2] border border-[#E6E4DD] p-6 flex flex-col justify-between gap-4">
                <div>
                  <span class="text-xs font-extrabold text-[#8C6A43]">CODE: ${p.code}</span>
                  <h2 class="text-xl font-extrabold mt-1">${p.label}</h2>
                </div>
                <button type="button" onclick="applyPromo('${p.code}')" class="rounded-full bg-[#111111] text-white px-4 py-2.5 text-xs font-bold">Apply ${p.code}</button>
              </div>
            `).join('')}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${discounted.map(renderProductCard).join('')}
          </div>
        </div>
      `;
    }

     const FAQ_ITEMS = [
      {
        topic: 'Orders & Tracking',
        q: 'How do I track my order after placing it?',
        a: 'Immediately after placing an order in Checkout, the live Order Tracker appears on screen. You can also open My Account -> Order Tracking anytime to inspect and step through fulfillment stages.',
      },
      {
        topic: 'Payments',
        q: 'Can I pay by Card or Cash on Delivery?',
        a: 'Yes. In My Account -> Payment Methods and during Checkout, you can choose Card Payment (with cardholder name, card number, expiry, and CVV) or Cash on Delivery.',
      },
      {
        topic: 'Accessibility (60+)',
        q: 'How do I make text and buttons even larger in the Older Adults interface?',
        a: 'Select the 60+ interface in the welcome modal or top header, then tap the A+ button right beside it in the header to enlarge text and scale buttons up together.',
      },
      {
        topic: 'Returns & Protection',
        q: 'What if an item arrives damaged or not as described?',
        a: 'Every Room26 purchase includes 30-day Buyer Protection. Contact the studio in My Account -> Messages or request support on this page for a prompt replacement or refund.',
      },
    ];

    function filterHelpFaqs(query) {
      const q = (query || '').trim().toLowerCase();
      const cards = document.querySelectorAll('.help-faq-card');
      cards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.style.display = !q || text.includes(q) ? '' : 'none';
      });
    }

    function renderHelpView() {
      return `
        <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div class="space-y-2">
            <h1 class="font-extrabold text-[#111111] text-2xl sm:text-3xl">Help &amp; Support Center</h1>
            <p class="text-[#666666] text-sm">
              Answers on order tracking, payments, accessibility settings, and 30-day buyer protection.
            </p>
          </div>

          <input
            type="text"
            oninput="filterHelpFaqs(this.value)"
            placeholder="Search help topics (tracking, card, cash, 60+, returns)..."
            class="w-full rounded-full bg-[#F7F6F2] text-[#111111] px-5 py-3 text-sm border border-[#E6E4DD] focus:outline-none focus:border-[#111111]"
          />

          <div class="space-y-3">
            ${FAQ_ITEMS.map((item) => `
              <div class="help-faq-card rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] p-5 space-y-1.5">
                <span class="block text-xs font-bold uppercase tracking-wider text-[#8C6A43]">${escapeHtml(item.topic)}</span>
                <h2 class="font-bold text-[#111111] text-base">${escapeHtml(item.q)}</h2>
                <p class="text-sm text-[#444444]">${escapeHtml(item.a)}</p>
              </div>
            `).join('')}
          </div>

          <form onsubmit="event.preventDefault(); this.reset(); showToast('Support inquiry sent to Room26 Concierge');" class="rounded-3xl bg-white border border-[#E6E4DD] p-6 space-y-4">
            <h2 class="font-extrabold text-lg text-[#111111]">Send a Concierge Message</h2>
            <textarea
              rows="3"
              required
              placeholder="Describe how we can assist with your order, payment, or account..."
              class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] p-4 text-sm focus:outline-none focus:border-[#111111]"
            ></textarea>
            <button type="submit" class="rounded-full bg-[#111111] text-white px-6 py-3 text-sm font-bold hover:bg-[#2A2A2A] transition">
              Submit Support Request
            </button>
          </form>
        </div>
      `;
    }

    function renderFavoritesView() {
      const saved = CATALOG.filter((p) => state.favorites.includes(p.id));
      return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <h1 class="font-extrabold text-2xl sm:text-3xl">Saved Wishlist (${saved.length})</h1>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${saved.map(renderProductCard).join('')}
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 7. MODALS (ENTRY WELCOME, SIGN IN, UPDATE SETTINGS)
    // -------------------------------------------------------------------------
    function closeModalRoot() {
      const root = document.getElementById('modal-root');
      if (root) root.innerHTML = '';
    }

    function openEntryModal() {
      const root = document.getElementById('modal-root');
      root.innerHTML = `
        <div onclick="closeModalRoot()" class="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div onclick="event.stopPropagation()" class="w-full max-w-3xl rounded-3xl bg-white border border-[#E6E4DD] shadow-2xl p-6 sm:p-8 space-y-6">
            <div class="flex items-start justify-between">
              <div>
                <h2 class="text-2xl font-extrabold text-[#111111]">Choose Your Preferred Interface</h2>
                <p class="text-sm text-[#555555] mt-1">Switch anytime between Original and 60+ comfort modes from the header.</p>
              </div>
              <button type="button" onclick="closeModalRoot()" class="w-9 h-9 rounded-full bg-[#F7F6F2] flex items-center justify-center !min-h-0">✕</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="rounded-2xl bg-[#F7F6F2] border-2 border-[#111111] p-5 space-y-3">
                <h3 class="text-lg font-extrabold">Original Interface</h3>
                <p class="text-sm text-[#555555]">Editorial gallery grid, full category filters, and crisp typography.</p>
                <button type="button" onclick="switchMode('original', true)" class="w-full rounded-full bg-[#111111] text-white py-2.5 text-sm font-bold">Continue with Original</button>
              </div>
              <div class="rounded-2xl bg-white border-2 border-[#E6E4DD] p-5 space-y-3">
                <h3 class="text-lg font-extrabold">Older Adults (60+)</h3>
                <p class="text-sm text-[#555555]">Larger readable text, big buttons, and A+ scaling in the header.</p>
                <button type="button" onclick="switchMode('older-adults', true)" class="w-full rounded-full bg-white border-2 border-[#111111] text-[#111111] py-2.5 text-sm font-extrabold">Open 60+ Interface</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function deriveNameFromEmail(email) {
      const prefix = String(email || '').split('@')[0] || 'Shopper';
      return prefix
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
    }

    function applyShopperAccountDetails({ name, email, address }) {
      const cleanEmail = String(email || '').trim() || 'shopper@room26.studio';
      const cleanName = String(name || '').trim() || deriveNameFromEmail(cleanEmail);
      const cleanAddress = String(address || '').trim() || 'Enter your delivery address in Profile';

      state.isSignedIn = true;
      state.profile = {
        name: cleanName,
        email: cleanEmail,
        address: cleanAddress,
      };
      state.recipientName = cleanName;
      state.deliveryAddress = cleanAddress;

      // Sync cardholder name with the signed-in shopper
      state.paymentConfig = state.paymentConfig || {
        method: 'card',
        cardholderName: cleanName,
        cardNumber: '4000 0000 0000 0002',
        expiry: '09/28',
        cvv: '000',
      };
      state.paymentConfig.cardholderName = cleanName;

      try {
        localStorage.setItem(
          'room26_shopper_account',
          JSON.stringify({ profile: state.profile })
        );
      } catch (err) {
        // Ignore storage errors in restricted environments
      }
    }

    function openAuthModal(defaultTab = 'signin') {
      const root = document.getElementById('modal-root');
      if (!root) return;

      const isRegister = defaultTab === 'register';

      root.innerHTML = `
        <div role="dialog" aria-modal="true" onclick="closeModalRoot()" class="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div onclick="event.stopPropagation()" class="w-full max-w-md rounded-3xl bg-white border border-[#E6E4DD] shadow-2xl p-6 sm:p-8 space-y-5 my-auto">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-extrabold text-[#111111]">
                ${isRegister ? 'Create Room26 Account' : 'Sign In to Room26'}
              </h2>
              <button type="button" onclick="closeModalRoot()" class="w-9 h-9 rounded-full bg-[#F7F6F2] flex items-center justify-center !min-h-0">✕</button>
            </div>

            <!-- Switch between Sign In and Create Account -->
            <div class="grid grid-cols-2 gap-1.5 rounded-full bg-[#F7F6F2] p-1 border border-[#E6E4DD]">
              <button
                type="button"
                onclick="openAuthModal('signin')"
                class="rounded-full py-2 text-xs font-bold transition !min-h-0 ${!isRegister ? 'bg-[#111111] text-white' : 'text-[#111111]'}"
              >
                Sign In
              </button>
              <button
                type="button"
                onclick="openAuthModal('register')"
                class="rounded-full py-2 text-xs font-bold transition !min-h-0 ${isRegister ? 'bg-[#111111] text-white' : 'text-[#111111]'}"
              >
                Create Account
              </button>
            </div>

            <form onsubmit="handleShopperAuthSubmit(event, ${isRegister})" class="space-y-4">
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">Full Name</label>
                <input
                  id="auth-name-input"
                  type="text"
                  ${isRegister ? 'required' : ''}
                  placeholder="Enter your full name"
                  class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm text-[#111111]"
                />
              </div>

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">Email Address</label>
                <input
                  id="auth-email-input"
                  type="email"
                  required
                  placeholder="you@example.com"
                  class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm text-[#111111]"
                />
              </div>

              ${
                isRegister
                  ? `
                    <div>
                      <label class="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">Delivery Address</label>
                      <input
                        id="auth-address-input"
                        type="text"
                        required
                        placeholder="Street address, City, Postal Code"
                        class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm text-[#111111]"
                      />
                    </div>
                  `
                  : ''
              }

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">Password</label>
                <input
                  id="auth-pass-input"
                  type="password"
                  required
                  placeholder="••••••••"
                  class="w-full rounded-2xl bg-[#F7F6F2] border border-[#E6E4DD] px-4 py-2.5 text-sm text-[#111111]"
                />
              </div>

              <button type="submit" class="w-full rounded-full bg-[#111111] text-white py-3 text-sm font-bold hover:bg-[#2A2A2A] transition">
                ${isRegister ? 'Create Account & Continue' : 'Sign In & Continue'}
              </button>
            </form>
          </div>
        </div>
      `;
    }

    function handleShopperAuthSubmit(e, isRegister) {
      e.preventDefault();
      const nameVal = (document.getElementById('auth-name-input')?.value || '').trim();
      const emailVal = (document.getElementById('auth-email-input')?.value || '').trim();
      const addrVal = (document.getElementById('auth-address-input')?.value || '').trim();

      // Check if this email was previously saved on this browser
      let savedProfile = null;
      try {
        const raw = localStorage.getItem('room26_shopper_account');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.profile?.email?.toLowerCase() === emailVal.toLowerCase()) {
            savedProfile = parsed.profile;
          }
        }
      } catch (err) {
        // Ignore storage errors
      }

      applyShopperAccountDetails({
        name: nameVal || savedProfile?.name || deriveNameFromEmail(emailVal),
        email: emailVal,
        address: addrVal || savedProfile?.address || 'Enter your delivery address in Profile',
      });

      closeModalRoot();
      renderApp();
      if (typeof showToast === 'function') {
        showToast(
          isRegister
            ? `Account created for ${state.profile.name}`
            : `Welcome back, ${state.profile.name}`
        );
      }
    }

    function openSettingsModal() {
      const root = document.getElementById('modal-root');
      root.innerHTML = `
        <div onclick="closeModalRoot()" class="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <form onsubmit="event.preventDefault(); state.localeSettings.region = document.getElementById('sel-reg').value; state.localeSettings.language = document.getElementById('sel-lang').value; state.localeSettings.currency = document.getElementById('sel-curr').value; closeModalRoot(); showToast('Settings saved'); renderApp();" onclick="event.stopPropagation()" class="w-full max-w-lg rounded-3xl bg-white border border-[#E6E4DD] shadow-2xl p-6 sm:p-8 space-y-4">
            <h2 class="text-2xl font-extrabold">Update your settings</h2>
            <p class="text-sm text-[#555555]">Set where you live, what language you speak and the currency you use.</p>
            <div>
              <label class="block text-sm font-bold mb-1">Region</label>
              <select id="sel-reg" class="w-full rounded-xl border border-[#9E9E9E] px-4 py-2.5 text-sm">
                ${['United Kingdom', 'United States', 'Sri Lanka', 'European Union', 'Japan'].map((r) => `<option value="${r}" ${state.localeSettings.region === r ? 'selected' : ''}>${r}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-sm font-bold mb-1">Language</label>
              <select id="sel-lang" class="w-full rounded-xl border border-[#9E9E9E] px-4 py-2.5 text-sm">
                ${['English (UK)', 'English (US)', 'Sinhala / English', 'Français', '日本語'].map((l) => `<option value="${l}" ${state.localeSettings.language === l ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-sm font-bold mb-1">Currency</label>
              <select id="sel-curr" class="w-full rounded-xl border-2 border-[#2563EB] px-4 py-2.5 text-sm">
                ${Object.values(CURRENCY_CONFIG).map((c) => `<option value="${c.code}" ${state.localeSettings.currency === c.code ? 'selected' : ''}>${c.label}</option>`).join('')}
              </select>
            </div>
            <div class="flex justify-end gap-3 pt-2">
              <button type="button" onclick="closeModalRoot()" class="rounded-full border border-[#767676] px-6 py-2 text-sm font-bold">Cancel</button>
              <button type="submit" class="rounded-full bg-[#3A3638] text-white px-6 py-2 text-sm font-bold">Save</button>
            </div>
          </form>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 8. MAIN RENDER LOOP
    // -------------------------------------------------------------------------
    function renderApp() {
      // Update header badges
      const favBadge = document.getElementById('badge-favorites');
      if (favBadge) {
        favBadge.textContent = state.favorites.length;
        favBadge.classList.toggle('hidden', state.favorites.length === 0);
      }

      const cartTotalQty = state.cartItems.reduce((s, i) => s + i.qty, 0);
      const cartBadge = document.getElementById('badge-cart');
      if (cartBadge) {
        cartBadge.textContent = cartTotalQty;
        cartBadge.classList.toggle('hidden', cartTotalQty === 0);
      }

      const accBtn = document.getElementById('nav-btn-account');
      if (accBtn) {
        accBtn.title = state.isSignedIn ? 'My Account & Order Tracking' : 'Sign In';
      }

      // Render category strip
      const stripInner = document.getElementById('category-strip-inner');
      if (stripInner) {
        stripInner.innerHTML = `
          <button type="button" onclick="selectCategoryAndGo('all')" class="px-3 py-1 rounded-full font-semibold whitespace-nowrap ${state.currentView === 'discover' && state.selectedCategory === 'all' ? 'bg-[#111111] text-white' : 'text-[#555555] hover:text-[#111111]'} !min-h-0">All</button>
          ${CATEGORIES.map((c) => `
            <button type="button" onclick="selectCategoryAndGo('${c.id}')" class="px-3 py-1 rounded-full font-semibold whitespace-nowrap ${state.currentView === 'discover' && state.selectedCategory === c.id ? 'bg-[#111111] text-white' : 'text-[#555555] hover:text-[#111111]'} !min-h-0">${escapeHtml(c.name)}</button>
          `).join('')}
        `;
      }

       function toggleFavorite(productId) {
      if (!Array.isArray(state.favorites)) {
        state.favorites = [];
      }
      const idx = state.favorites.indexOf(productId);
      let message = '';

      if (idx >= 0) {
        state.favorites.splice(idx, 1);
        message = 'Removed from Saved Wishlist';
      } else {
        state.favorites.unshift(productId);
        message = 'Saved to Wishlist';
      }

      renderApp();
      showToast(message);
    }


    // Render active main view
   const mainEl = document.getElementById('app-main');
   if (!mainEl) return;

   let html = '';
   if (state.currentView === 'home') html = renderHomeView();
   else if (state.currentView === 'discover') html = renderDiscoverView();
   else if (state.currentView === 'product') html = renderProductDetailView();
   else if (state.currentView === 'cart') html = renderCartView();
   else if (state.currentView === 'account') html = renderAccountView();
   else if (state.currentView === 'deals') html = renderDealsView();
   else if (state.currentView === 'help') html = renderHelpView();
   else if (state.currentView === 'favorites') html = renderFavoritesView();
   mainEl.innerHTML = html || '';


if (window.lucide && typeof window.lucide.createIcons === 'function') {
  window.lucide.createIcons();
}
    }

    // Boot application
    window.addEventListener('DOMContentLoaded', () => {
      renderApp();
      openEntryModal();
    });