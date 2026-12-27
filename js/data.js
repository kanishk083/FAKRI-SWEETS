/* ------------------------------------------------------------------
   FAKHRI SWEETS: SITE DATA
   This is the one file to edit for branches and the menu.
   - whatsapp / phone: digits only, with country code (e.g. 919322139307).
     Leave '' and that branch's call / WhatsApp buttons fall back to the head branch.
   - since: the year a branch opened. Leave '' and the card shows a placeholder.
   - delivery: paste each app's link for that branch. Buttons stay hidden until a link is set.
   - menu img: leave '' and the card shows "Photo coming soon".
------------------------------------------------------------------- */
(function () {
  window.FAKHRI = {
    brand: {
      name: 'Fakhri Sweets',
      founded: 1945,
      instagram: 'https://www.instagram.com/fakhrisfb/',
      facebook: 'https://facebook.com/fakhrisweet',
      googleRating: null, // e.g. 4.4
      googleReviewCount: null, // e.g. 1200
    },

    branches: [
      {
        id: 'mumbai', city: 'Mumbai', area: '', country: 'India', head: true, since: '1945',
        address: 'SBUT, Transit B Block, 1st Floor, Shop No. 46, Mumbai 400003',
        hours: '[Opening hours]',
        phone: '919322139307', whatsapp: '919322139307',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+SBUT+Mumbai+400003',
        delivery: [{ app: 'Zomato', url: '' }, { app: 'Swiggy', url: '' }],
      },
      {
        id: 'indore', city: 'Indore', area: '', country: 'India', since: '2006',
        address: 'G-4, Qutbi Apartment, 232 Khatiwala Tank, Saifee Nagar, Indore 452014',
        hours: '[Opening hours]', phone: '917312463907', whatsapp: '918169059399',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Saifee+Nagar+Indore',
        delivery: [{ app: 'Zomato', url: '' }, { app: 'Swiggy', url: '' }],
      },
      {
        id: 'deira', city: 'Dubai', area: 'Deira', country: 'UAE', since: '2001',
        address: 'Shop No. 8, Ayal Nasser Road, Deira, P.O. Box 45697, Dubai, U.A.E.',
        hours: '[Opening hours]', phone: '97142712830', whatsapp: '971567953132',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Ayal+Nasser+Road+Deira+Dubai',
        delivery: [{ app: 'Talabat', url: '' }, { app: 'Deliveroo', url: '' }, { app: 'Careem', url: '' }, { app: 'Noon Food', url: '' }],
      },
      {
        id: 'qusais', city: 'Dubai', area: 'Qusais', country: 'UAE', since: '2008',
        address: 'Shop No. 3, Al Qusais, Al Nahda 2, P.O. Box 45697, Dubai, U.A.E.',
        hours: '[Opening hours]', phone: '97142521911', whatsapp: '971567953132',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Al+Nahda+2+Al+Qusais+Dubai',
        delivery: [{ app: 'Talabat', url: '' }, { app: 'Deliveroo', url: '' }, { app: 'Careem', url: '' }, { app: 'Noon Food', url: '' }],
      },
      {
        // WhatsApp: client gave one UAE mobile (the Dubai one); confirm Sharjah uses it too.
        id: 'sharjah', city: 'Sharjah', area: 'Rolla', country: 'UAE', since: '2004',
        address: 'Shop No. 2, Al Shuwaiheen Area, Rolla, P.O. Box 20081, Sharjah, U.A.E.',
        hours: '[Opening hours]', phone: '97165507989', whatsapp: '971567953132',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Rolla+Sharjah',
        delivery: [{ app: 'Talabat', url: '' }, { app: 'Deliveroo', url: '' }, { app: 'Careem', url: '' }, { app: 'Noon Food', url: '' }],
      },
      {
        id: 'kuwait', city: 'Kuwait', area: 'Salmiyah', country: 'Kuwait', since: '2005',
        address: 'Building No. 11, Sakif Street, Kitaa 10, Sarah Yusuf Al-Badar, Salmiyah, Kuwait',
        hours: '[Opening hours]', phone: '96525617251', whatsapp: '96594945073',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Salmiyah+Kuwait',
        delivery: [{ app: 'Talabat', url: '' }, { app: 'Deliveroo', url: '' }],
      },
    ],

    categories: [
      { id: 'all', label: 'All' },
      { id: 'sweets', label: 'Sweets' },
      { id: 'farsan', label: 'Farsan' },
      { id: 'bakery', label: 'Bakery' },
    ],

    /* The client's list (Dec 2026). sig: shows in "The Sweets Collection".
       Photo matches still to be confirmed by the client: Bundi Laddu, Pista Pak, Kesar Peda, Aflatoon. */
    /* "Our most selling products", in the client's order (items with photos still show first) */
    bestSellers: ['malai-mango', 'dryfruit-barfi', 'kaju-katli', 'gulab-jamun', 'ras-malai', 'malai-khaja',
      'mumbai-mix', 'dubai-mix', 'khari-puri', 'khari', 'varkhi', 'oats-cookie'],

    menu: [
      { id: 'malai-mango', name: 'Malai Mango', cat: 'sweets', tag: 'Seasonal', img: 'assets/img/m-mango-malai.jpg', desc: 'Malai and ripe mango, back every mango season.' },
      { id: 'malai-blackcurrant', name: 'Malai Blackcurrant', cat: 'sweets', img: 'assets/img/m-malai-blackcurrant.jpg', desc: 'Malai with a tart blackcurrant swirl.' },
      { id: 'malai-shahi-pista', name: 'Malai Shahi Pista', cat: 'sweets', img: 'assets/img/m-malai-shahi-pista.jpg', desc: 'Rich malai finished with pistachio.' },
      { id: 'dryfruit-barfi', name: 'Dry Fruit Barfi', cat: 'sweets', img: 'assets/img/m-dryfruit-bars.jpg', desc: 'Barfi packed with dry fruits and nuts.' },
      { id: 'walnut-barfi', name: 'Walnut Barfi', cat: 'sweets', img: '', desc: 'Barfi made with walnuts.' },
      { id: 'roasted-kaju-pak', name: 'Roasted Kaju Pak', cat: 'sweets', img: '', desc: 'Roasted cashews set into a rich pak.' },
      { id: 'kaju-katli', name: 'Kaju Katli', cat: 'sweets', img: 'assets/img/m-kaju-katli.jpg', desc: 'Cashew diamonds finished with silver varq.' },
      { id: 'kesar-kaju-katli', name: 'Kesar Kaju Katli', cat: 'sweets', img: 'assets/img/m-kesar-kaju-katli.jpg', desc: 'Kaju katli with saffron.' },
      { id: 'gulab-jamun', name: 'Gulab Jamun', cat: 'sweets', img: 'assets/img/m-gulab-jamun.jpg', desc: 'Soft khoya dumplings in cardamom syrup.' },
      { id: 'bundi-laddu', name: 'Bundi Laddu', cat: 'sweets', img: 'assets/img/m-bundi-laddu.jpg', desc: 'Bundi pearls pressed into laddus.' },
      { id: 'rasgulla', name: 'Rasgulla', cat: 'sweets', img: 'assets/img/m-rasgulla.jpg', desc: 'Spongy chhena balls in light syrup.' },
      { id: 'ras-malai', name: 'Ras Malai', cat: 'sweets', img: '', desc: 'Soft chhena discs soaked in sweetened milk.' },
      { id: 'aflatoon', name: 'Aflatoon', cat: 'sweets', img: 'assets/img/m-aflatoon-pieces.jpg', desc: 'The old Mumbai favourite, rich with ghee and nuts.' },
      { id: 'pista-pak', name: 'Pista Pak', cat: 'sweets', img: 'assets/img/m-pista-pak.jpg', desc: 'A rich pak made with pistachios.' },
      { id: 'badam-pak', name: 'Badam Pak', cat: 'sweets', img: '', desc: 'A rich pak made with almonds.' },
      { id: 'kesar-peda', name: 'Kesar Peda', cat: 'sweets', img: 'assets/img/m-kesar-peda.jpg', desc: 'Milk peda with saffron.' },
      { id: 'dryfruit-roll', name: 'Dry Fruit Roll', cat: 'sweets', img: 'assets/img/m-dryfruit-roll.jpg', desc: 'Chopped dry fruits, rolled and sliced.' },
      { id: 'malai-khaja', name: 'Malai Khaja', cat: 'sweets', tag: 'Signature', img: 'assets/img/m-malai-khaja.jpg', desc: 'Our most loved speciality: crisp layers filled with malai.' },

      { id: 'mumbai-mix', name: 'Mumbai Mix', cat: 'farsan', img: 'assets/img/f-mumbai-mix.jpg', desc: 'Our Mumbai special mix chevda.' },
      { id: 'dubai-mix', name: 'Dubai Mix', cat: 'farsan', img: '', desc: 'Our Dubai-style namkeen mix.' },
      { id: 'khari-puri', name: 'Khari Puri', cat: 'farsan', img: 'assets/img/f-khari-puri.jpg', desc: 'Crisp, salted puris.' },
      { id: 'cornflakes-chevda', name: 'Cornflakes Chevda', cat: 'farsan', img: 'assets/img/f-masala-chivda.jpg', desc: 'Crunchy cornflakes chevda with curry leaves.' },

      { id: 'khari', name: 'Khari', cat: 'bakery', img: 'assets/img/b-khari.jpg', desc: 'Flaky, buttery puff pastry.' },
      { id: 'varkhi', name: 'Varkhi', cat: 'bakery', img: 'assets/img/b-varkhi.jpg', desc: 'Round, buttery and flaky.' },
      { id: 'oats-cookie', name: 'Oats Cookie', cat: 'bakery', img: 'assets/img/b-oats-cookies.jpg', desc: 'Wholesome oats, baked crisp.' },
    ],

    /* Everything else the client lists (text only, under the menu). Spellings to confirm. */
    more: [
      { label: 'Sweets', items: ['Malai Kesar Badam', 'Malai Blueberry', 'Malai Ghota', 'Salam Pak', 'Mango Barfi', 'Kaju Pak', 'Kesar Pista Pak', 'Anjeer Barfi', 'Sutarfeni'] },
      { label: 'Farsan', items: ['Ratlami Sev', 'Lasan Sev', 'Poha Chevda', 'Thepla Puri', 'Gathiya', 'Bhavnagari', 'Shakkar Para'] },
      { label: 'Bakery', items: ['Wheat Khari', 'Rusks', 'Special Kaju Toast', 'French Butter Roll', 'Nankhatai', 'Shrewsbury Cookies', 'Almond Cookies', 'Royal Kaju Cookies', 'Bombay Bread', 'Brun Bread', 'Naan', 'Cakes', 'Pastries'] },
      { label: 'Desserts', items: ['Falooda', 'Milkshakes', 'Lassi', 'Brownies', 'Soufflé', 'Cheesecakes'] },
      { label: 'Snacks', items: ['Indian Chaat', 'Punjabi Samosa', 'Potato Wada', 'Cheese Rolls', 'Sandwiches', 'Cutlets', 'Shahi Rolls'] },
    ],

    /* Real quotes from the old site / public reviews. Add names only with permission. */
    reviews: [
      { text: 'Malai speciality sweets are the best.', who: 'Google review' },
      { text: 'So fresh and yummy.', who: 'Google review' },
      { text: 'The price is very pocket friendly and the quality of the food is amazing.', who: 'Google review' },
      { text: 'A very famous sweet shop with varieties of different sweets.', who: 'Google review' },
    ],
  };
})();
