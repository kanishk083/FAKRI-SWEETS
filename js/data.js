/* ------------------------------------------------------------------
   FAKHRI SWEETS: SITE DATA
   This is the one file to edit for numbers, branches, menu and prices.
   - price: set a number per currency (INR for India, AED for UAE, KWD for Kuwait).
     Leave null and the site shows "Price on request".
   - whatsapp / phone: digits only, with country code (e.g. 919322139307).
     Leave '' and that branch's call / WhatsApp buttons fall back to the head branch.
------------------------------------------------------------------- */
(function () {
  const S = window.STITCH;

  window.FAKHRI = {
    brand: {
      name: 'Fakhri Sweets',
      founded: 1947,
      instagram: 'https://instagram.com/fakhrisweets',
      facebook: 'https://facebook.com/fakhrisweet',
      googleRating: null, // e.g. 4.4
      googleReviewCount: null, // e.g. 1200
    },

    branches: [
      {
        id: 'mumbai', city: 'Mumbai', area: '', country: 'India', currency: 'INR', head: true,
        address: 'SBUT, Transit B Block, 1st Floor, Shop No. 46, Bhendi Bazaar, Mumbai 400003',
        hours: '[Opening hours]',
        phone: '919322139307', whatsapp: '919322139307',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Bhendi+Bazaar+Mumbai+400003',
      },
      {
        id: 'indore', city: 'Indore', area: '', country: 'India', currency: 'INR',
        address: 'G-4, Qutbi Apartment, 232 Khatiwala Tank, Saifee Nagar, Indore 452014',
        hours: '[Opening hours]', phone: '917312463907', whatsapp: '918169059399',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Saifee+Nagar+Indore',
      },
      {
        id: 'deira', city: 'Dubai', area: 'Deira', country: 'UAE', currency: 'AED',
        address: 'Shop No. 8, Ayal Nasser Road, Deira, P.O. Box 45697, Dubai, U.A.E.',
        hours: '[Opening hours]', phone: '97142712830', whatsapp: '971567953132',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Ayal+Nasser+Road+Deira+Dubai',
      },
      {
        id: 'qusais', city: 'Dubai', area: 'Qusais', country: 'UAE', currency: 'AED',
        address: 'Shop No. 3, Al Qusais, Al Nahda 2, P.O. Box 45697, Dubai, U.A.E.',
        hours: '[Opening hours]', phone: '97142521911', whatsapp: '971567953132',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Al+Nahda+2+Al+Qusais+Dubai',
      },
      {
        // WhatsApp: client gave one UAE mobile (the Dubai one); confirm Sharjah uses it too.
        id: 'sharjah', city: 'Sharjah', area: '', country: 'UAE', currency: 'AED',
        address: 'Shop No. 2, Al Shuwaiheen Area, Rolla, P.O. Box 20081, Sharjah, U.A.E.',
        hours: '[Opening hours]', phone: '97165507989', whatsapp: '971567953132',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Rolla+Sharjah',
      },
      {
        id: 'kuwait', city: 'Kuwait', area: '', country: 'Kuwait', currency: 'KWD',
        address: 'Building No. 11, Sakif Street, Kitaa 10, Sarah Yusuf Al-Badar, Salmiyah, Kuwait',
        hours: '[Opening hours]', phone: '96525617251', whatsapp: '96594945073',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Salmiyah+Kuwait',
      },
    ],

    currency: { INR: '₹', AED: 'AED ', KWD: 'KWD ' },

    /* Weight options per unit type. "kg" items are priced per kg. */
    units: {
      kg: ['250 g', '500 g', '1 kg', '2 kg'],
      cake: ['500 g', '1 kg', '1.5 kg', '2 kg'],
      pc: ['1 pc', '2 pcs', '4 pcs', '6 pcs'],
    },

    categories: [
      { id: 'all', label: 'All' },
      { id: 'malai', label: 'Malai' },
      { id: 'mithai', label: 'Mithai' },
      { id: 'farsan', label: 'Farsan' },
      { id: 'bakery', label: 'Bakery' },
      { id: 'cakes', label: 'Cakes' },
    ],

    /* tag: short badge on the photo. sig: shows in "The Malai Collection" carousel. */
    menu: [
      { id: 'malai-khaja', name: 'Malai Khaja', cat: 'malai', unit: 'kg', sig: true, tag: 'Signature', img: S.malaiKhaja, desc: 'Our most loved speciality: crisp layers filled with fresh malai.', price: { INR: null, AED: null, KWD: null } },
      { id: 'mango-malai', name: 'Mango Malai Khaja', cat: 'malai', unit: 'kg', sig: true, tag: 'Seasonal', img: 'assets/img/m-mango-malai.jpg', desc: 'The summer favourite, back every mango season.', price: { INR: null, AED: null, KWD: null } },
      { id: 'malai-dark-choc', name: 'Malai Dark Chocolate', cat: 'malai', unit: 'kg', sig: true, tag: 'New twist', img: S.malaiDarkChoc, desc: 'Fresh malai meets rich dark chocolate.', price: { INR: null, AED: null, KWD: null } },
      { id: 'malai-angaara', name: 'Malai Angaara', cat: 'malai', unit: 'kg', sig: true, img: S.malaiAngaara, desc: 'Our roasted malai speciality.', price: { INR: null, AED: null, KWD: null } },
      { id: 'malai-ghota', name: 'Malai Ghota', cat: 'malai', unit: 'kg', sig: true, img: S.malaiGhota, desc: 'Slow-stirred, velvety malai.', price: { INR: null, AED: null, KWD: null } },
      { id: 'malai-blackcurrant', name: 'Malai Blackcurrant', cat: 'malai', unit: 'kg', sig: true, img: S.malaiBlackcurrant, desc: 'Fresh malai with a tart blackcurrant swirl.', price: { INR: null, AED: null, KWD: null } },

      { id: 'malpua', name: 'Malpua', cat: 'mithai', unit: 'kg', tag: 'Mumbai classic', img: S.malpua, desc: 'Golden, syrup-soaked and best eaten warm.', price: { INR: null, AED: null, KWD: null } },
      { id: 'gulab-jamun', name: 'Gulab Jamun', cat: 'mithai', unit: 'kg', tag: 'Bestseller', img: S.gulabJamun, desc: 'Soft khoya dumplings in cardamom syrup.', price: { INR: null, AED: null, KWD: null } },
      { id: 'kaju-katli', name: 'Kaju Katli', cat: 'mithai', unit: 'kg', tag: 'Gift favourite', img: S.kajuKatli, desc: 'Cashew diamonds finished with silver varq.', price: { INR: null, AED: null, KWD: null } },
      { id: 'anjeer-halwa', name: 'Anjeer Halwa', cat: 'mithai', unit: 'kg', img: 'assets/img/m-dryfruit-bars.jpg', desc: 'Rich fig halwa with dry fruits.', price: { INR: null, AED: null, KWD: null } },
      { id: 'gajar-halwa', name: 'Gajar Halwa', cat: 'mithai', unit: 'kg', img: 'assets/img/m-gajar-halwa.jpg', desc: 'Carrots slow-cooked with milk and ghee, finished with nuts.', price: { INR: null, AED: null, KWD: null } },
      { id: 'rasgulla', name: 'Rasgulla', cat: 'mithai', unit: 'kg', img: S.rasgulla, desc: 'Spongy chhena balls in light syrup.', price: { INR: null, AED: null, KWD: null } },
      { id: 'aflatoon', name: 'Aflatoon', cat: 'mithai', unit: 'kg', tag: 'Mumbai classic', img: S.aflatoon, desc: 'The old Mumbai favourite, rich with ghee and nuts.', price: { INR: null, AED: null, KWD: null } },

      { id: 'special-chivda', name: 'Fakhri Special Chivda', cat: 'farsan', unit: 'kg', tag: 'Farsan', img: 'assets/img/f-special-chivda.jpg', desc: 'Crunchy mix with nuts and curry leaves.', price: { INR: null, AED: null, KWD: null } },
      { id: 'masala-chivda', name: 'Masala Chivda', cat: 'farsan', unit: 'kg', img: 'assets/img/f-masala-chivda.jpg', desc: 'Spiced flakes with peanuts and curry leaves.', price: { INR: null, AED: null, KWD: null } },
      { id: 'gathiya', name: 'Gathiya', cat: 'farsan', unit: 'kg', img: 'assets/img/f-gathiya.jpg', desc: 'Soft, thick besan gathiya.', price: { INR: null, AED: null, KWD: null } },
      { id: 'sev', name: 'Fine Sev', cat: 'farsan', unit: 'kg', img: 'assets/img/f-sev.jpg', desc: 'Thin, crisp besan sev.', price: { INR: null, AED: null, KWD: null } },
      { id: 'tikha-sev', name: 'Tikha Sev', cat: 'farsan', unit: 'kg', img: 'assets/img/f-tikha-sev.jpg', desc: 'Thick sev with a spicy kick.', price: { INR: null, AED: null, KWD: null } },
      { id: 'chana-dal', name: 'Chana Dal', cat: 'farsan', unit: 'kg', img: 'assets/img/f-chana-dal.jpg', desc: 'Crisp fried chana dal, lightly salted.', price: { INR: null, AED: null, KWD: null } },
      { id: 'methi-puri', name: 'Methi Puri', cat: 'farsan', unit: 'kg', img: 'assets/img/f-methi-puri.jpg', desc: 'Crisp puris with fenugreek.', price: { INR: null, AED: null, KWD: null } },
      { id: 'wafers', name: 'Wafers', cat: 'farsan', unit: 'kg', img: 'assets/img/f-wafers.jpg', desc: 'Thin, crisp and lightly salted.', price: { INR: null, AED: null, KWD: null } },

      { id: 'butter-khari', name: 'Butter Khari', cat: 'bakery', unit: 'kg', tag: 'Must try', img: S.butterKhari, desc: 'Flaky, buttery and perfect with chai.', price: { INR: null, AED: null, KWD: null } },
      { id: 'tea-biscuits', name: 'Tea Biscuits', cat: 'bakery', unit: 'kg', tag: 'Bakery', img: 'assets/img/b-tea-biscuits.jpg', desc: 'Golden, crumbly and made for chai.', price: { INR: null, AED: null, KWD: null } },
      { id: 'oats-cookies', name: 'Oats Cookies', cat: 'bakery', unit: 'kg', img: 'assets/img/b-oats-cookies.jpg', desc: 'Wholesome oats, baked crisp.', price: { INR: null, AED: null, KWD: null } },
      { id: 'dryfruit-cookies', name: 'Dry Fruit Cookies', cat: 'bakery', unit: 'kg', img: 'assets/img/b-dryfruit-cookies.jpg', desc: 'Packed with chopped nuts.', price: { INR: null, AED: null, KWD: null } },
      { id: 'coconut-jam', name: 'Coconut Jam Cookies', cat: 'bakery', unit: 'kg', img: 'assets/img/b-coconut-jam.jpg', desc: 'Coconut rings with a jam centre.', price: { INR: null, AED: null, KWD: null } },
      { id: 'tutti-frutti', name: 'Tutti Frutti Biscuits', cat: 'bakery', unit: 'kg', img: 'assets/img/b-tutti-frutti.jpg', desc: 'Buttery bars dotted with tutti frutti.', price: { INR: null, AED: null, KWD: null } },

      { id: 'black-forest', name: 'Black Forest Cake', cat: 'cakes', unit: 'cake', tag: 'Cakes', img: 'assets/img/c-black-forest.jpg', desc: 'Chocolate sponge, cream and cherries.', price: { INR: null, AED: null, KWD: null } },
      { id: 'chocolate-cake', name: 'Chocolate Celebration Cake', cat: 'cakes', unit: 'cake', img: 'assets/img/c-chocolate.jpg', desc: 'Rich chocolate, finished for the occasion.', price: { INR: null, AED: null, KWD: null } },
      { id: 'celebration-cake', name: 'Dry Fruit Cream Cake', cat: 'cakes', unit: 'cake', img: 'assets/img/c-celebration.jpg', desc: 'Soft cream cake topped with almonds and pistachio.', price: { INR: null, AED: null, KWD: null } },
      { id: 'strawberry-pastry', name: 'Strawberry Pastry', cat: 'cakes', unit: 'pc', img: 'assets/img/c-strawberry-pastry.jpg', desc: 'Light strawberry mousse pastry.', price: { INR: null, AED: null, KWD: null } },
    ],

    /* Orderable items without a photo yet: shown as a compact list under the grid. */
    more: [
      { id: 'rabri', name: 'Rabri', cat: 'malai', unit: 'kg', price: { INR: null, AED: null, KWD: null } },
      { id: 'kesar-katli', name: 'Kesar Katli', cat: 'mithai', unit: 'kg', price: { INR: null, AED: null, KWD: null } },
      { id: 'anjeer-barfi', name: 'Anjeer Barfi', cat: 'mithai', unit: 'kg', price: { INR: null, AED: null, KWD: null } },
      { id: 'dryfruit-barfi', name: 'Dry Fruit Barfi', cat: 'mithai', unit: 'kg', price: { INR: null, AED: null, KWD: null } },
      { id: 'bundi-laddoo', name: 'Bundi Laddoo', cat: 'mithai', unit: 'kg', price: { INR: null, AED: null, KWD: null } },
      { id: 'yellow-petha', name: 'Yellow Petha', cat: 'mithai', unit: 'kg', price: { INR: null, AED: null, KWD: null } },
      { id: 'sugar-free', name: 'Sugar-free range', cat: 'mithai', unit: 'kg', price: { INR: null, AED: null, KWD: null } },
    ],

    gifts: [
      { id: 'malai-box', name: 'The Malai Box', tag: 'Malai special', img: S.giftMalai, desc: 'A selection of our fresh malai specialities.', contents: ['Malai Khaja', 'Malai Angaara', 'Malai Ghota'], price: { INR: null, AED: null, KWD: null } },
      { id: 'dryfruit-box', name: 'Dry Fruit Barfi Box', tag: 'Keeps longer', img: S.giftDryFruit, desc: 'Kaju katli, anjeer barfi and dry fruit barfi.', contents: ['Kaju Katli', 'Anjeer Barfi', 'Dry Fruit Barfi'], price: { INR: null, AED: null, KWD: null } },
      { id: 'festive-box', name: 'Festive Assortment', tag: 'Festive special', img: S.giftFestive, desc: 'Our classic mithai, boxed for sharing.', contents: ['Mixed mithai', 'Farsan', 'Bakery'], price: { INR: null, AED: null, KWD: null } },
    ],

    occasions: ['Eid', 'Ramadan', 'Wedding', 'Diwali', 'New baby', 'Corporate'],

    /* Real quotes from the old site / public reviews. Add names only with permission. */
    reviews: [
      { text: 'Malai speciality sweets are the best.', who: 'Google review' },
      { text: 'So fresh and yummy.', who: 'Google review' },
      { text: 'The price is very pocket friendly and the quality of the food is amazing.', who: 'Google review' },
      { text: 'A very famous sweet shop with varieties of different sweets.', who: 'Google review' },
    ],
  };
})();
