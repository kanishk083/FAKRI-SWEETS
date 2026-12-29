/* ------------------------------------------------------------------
   FAKHRI SWEETS: SITE DATA
   This is the one file to edit for branches and the menu.
   - whatsapp / phone: digits only, with country code (e.g. 919892739441).
     Leave '' and that branch's call / WhatsApp buttons fall back to the head office.
   - since: the year a branch opened. Leave '' and the card shows a placeholder.
   - delivery: paste each app's link for that branch. Buttons stay hidden until a link is set.
   - menu img: leave '' and the card shows "Photo coming soon".
------------------------------------------------------------------- */
(function () {
  window.FAKHRI = {
    brand: {
      name: 'Fakhri Sweets',
      founded: 1947,
      instagram: 'https://www.instagram.com/fakhrisfb/',
      facebook: 'https://facebook.com/fakhrisweet',
      googleRating: null, // e.g. 4.4
      googleReviewCount: null, // e.g. 1200
    },

    branches: [
      {
        id: 'mumbai', city: 'Mumbai', area: '', country: 'India', head: true, since: '1947',
        address: 'SBUT, Transit B Block, 1st Floor, Shop No. 46, Mumbai 400003',
        hours: '[Opening hours]',
        phone: '919892739441', phone2: '919322139307', whatsapp: '919892739441',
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
        delivery: [{ app: 'Keeta', url: '' }, { app: 'Talabat', url: '' }],
      },
      {
        id: 'qusais', city: 'Dubai', area: 'Qusais', country: 'UAE', since: '2008',
        address: 'Shop No. 3, Al Qusais, Al Nahda 2, P.O. Box 45697, Dubai, U.A.E.',
        hours: '[Opening hours]', phone: '97142521911', whatsapp: '971567953132',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Al+Nahda+2+Al+Qusais+Dubai',
        delivery: [{ app: 'Keeta', url: '' }, { app: 'Talabat', url: '' }],
      },
      {
        // WhatsApp: client gave one UAE mobile (the Dubai one); confirm Sharjah uses it too.
        id: 'sharjah', city: 'Sharjah', area: 'Rolla', country: 'UAE', since: '2004',
        address: 'Shop No. 2, Al Shuwaiheen Area, Rolla, P.O. Box 20081, Sharjah, U.A.E.',
        hours: '[Opening hours]', phone: '97165507989', whatsapp: '971567953132',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Rolla+Sharjah',
        delivery: [{ app: 'Keeta', url: '' }, { app: 'Talabat', url: '' }],
      },
      {
        id: 'kuwait', city: 'Kuwait', area: 'Salmiyah', country: 'Kuwait', since: '2005',
        address: 'Building No. 11, Sakif Street, Kitaa 10, Sarah Yusuf Al-Badar, Salmiyah, Kuwait',
        hours: '[Opening hours]', phone: '96525617251', whatsapp: '96594945073',
        map: 'https://maps.google.com/?q=Fakhri+Sweets+Salmiyah+Kuwait',
        delivery: [{ app: 'Keeta', url: '' }],
      },
    ],

    categories: [
      { id: 'all', label: 'All' },
      { id: 'sweets', label: 'Sweets' },
      { id: 'farsan', label: 'Farsan' },
      { id: 'bakery', label: 'Bakery' },
      { id: 'cakes', label: 'Cakes & Desserts' },
    ],

    /* The client's list (Dec 2026). sig: shows in "The Sweets Collection". */
    /* "Our most selling products", in the client's order (items with photos still show first) */
    bestSellers: ['malai-mango', 'dryfruit-barfi', 'kaju-katli', 'gulab-jamun', 'ras-malai', 'malai-khaja',
      'mumbai-mix', 'dubai-mix', 'khari-puri', 'khari', 'varkhi', 'oats-cookie'],

    menu: [
      { id: 'malai-mango', name: 'Malai Mango', cat: 'sweets', tag: 'Signature', img: 'assets/img/m-mango-malai.jpg', desc: 'Our signature malai, made with ripe mango.' },
      { id: 'malai-blackcurrant', name: 'Malai Blackcurrant', cat: 'sweets', img: 'assets/img/m-malai-blackcurrant.jpg', desc: 'Malai with a tart blackcurrant swirl.' },
      { id: 'malai-shahi-pista', name: 'Malai Shahi Pista', cat: 'sweets', img: 'assets/img/m-malai-shahi-pista.jpg', desc: 'Rich malai finished with pistachio.' },
      { id: 'dryfruit-barfi', name: 'Dry Fruit Barfi', cat: 'sweets', img: 'assets/img/m-dryfruit-bars.jpg', desc: 'Barfi packed with dry fruits and nuts.' },
      { id: 'walnut-barfi', name: 'Walnut Barfi', cat: 'sweets', img: '', desc: 'Barfi made with walnuts.' },
      { id: 'roasted-kaju-pak', name: 'Roasted Kaju Pak', cat: 'sweets', img: '', desc: 'Roasted cashews set into a rich pak.' },
      { id: 'kaju-katli', name: 'Kaju Katli', cat: 'sweets', img: 'assets/img/m-kaju-katli.jpg', desc: 'Cashew diamonds finished with silver varq.' },
      { id: 'kesar-kaju-katli', name: 'Kesar Kaju Katli', cat: 'sweets', img: 'assets/img/m-kesar-kaju-katli.jpg', desc: 'Kaju katli with saffron.' },
      { id: 'gulab-jamun', name: 'Gulab Jamun', cat: 'sweets', img: 'assets/img/m-gulab-jamun.jpg', desc: 'Soft khoya dumplings in cardamom syrup.' },
      { id: 'bundi-laddu', name: 'Bundi Laddu', cat: 'sweets', img: 'assets/img/m-bundi-laddu-nuts.jpg', desc: 'Bundi pearls pressed into laddus.' },
      { id: 'rasgulla', name: 'Rasgulla', cat: 'sweets', img: 'assets/img/m-rasgulla-bowl.jpg', desc: 'Spongy chhena balls in light syrup.' },
      { id: 'ras-malai', name: 'Ras Malai', cat: 'sweets', img: '', desc: 'Soft chhena discs soaked in sweetened milk.' },
      { id: 'aflatoon', name: 'Aflatoon', cat: 'sweets', img: 'assets/img/m-aflatoon-pieces.jpg', desc: 'The old Mumbai favourite, rich with ghee and nuts.' },
      { id: 'pista-pak', name: 'Pista Pak', cat: 'sweets', img: '', desc: 'A rich pak made with pistachios.' },
      { id: 'badam-pak', name: 'Badam Pak', cat: 'sweets', img: '', desc: 'A rich pak made with almonds.' },
      { id: 'kesar-peda', name: 'Kesar Peda', cat: 'sweets', img: '', desc: 'Milk peda with saffron.' },
      { id: 'dryfruit-roll', name: 'Dry Fruit Roll', cat: 'sweets', img: 'assets/img/m-dryfruit-roll.jpg', desc: 'Chopped dry fruits, rolled and sliced.' },
      { id: 'malai-khaja', name: 'Malai Khaja', cat: 'sweets', tag: 'Signature', img: 'assets/img/m-malai-khaja.jpg', desc: 'Our most loved speciality: crisp layers filled with malai.' },
      { id: 'malai-kasturi', name: 'Malai Kasturi', cat: 'sweets', img: 'assets/img/m-malai-kasturi.jpg', desc: 'Rich malai bars topped with nuts.' },
      { id: 'dudhi-halwa', name: 'Dudhi Halwa', cat: 'sweets', img: 'assets/img/m-dudhi-halwa.jpg', desc: 'Grated bottle gourd cooked in milk.' },
      { id: 'rose-peda', name: 'Rose Peda', cat: 'sweets', img: 'assets/img/m-rose-peda.jpg', desc: 'Soft milk peda with rose.' },
      { id: 'ghevar', name: 'Ghevar', cat: 'sweets', img: 'assets/img/m-ghevar.jpg', desc: 'Crisp, honeycomb-textured ghevar with almonds.' },
      { id: 'icecream-barfi', name: 'Icecream Barfi', cat: 'sweets', img: 'assets/img/m-icecream-barfi.jpg', desc: 'Soft pink barfi topped with nuts.' },
      { id: 'pineapple-barfi', name: 'Pineapple Barfi', cat: 'sweets', img: 'assets/img/m-pineapple-barfi.jpg', desc: 'Pineapple barfi topped with nuts.' },
      { id: 'gajar-halwa', name: 'Gajar Halwa', cat: 'sweets', img: 'assets/img/m-gajar-halwa-bowl.jpg', desc: 'Grated carrot halwa with nuts.' },
      { id: 'mawa-samosa', name: 'Mawa Samosa', cat: 'sweets', img: 'assets/img/m-mawa-samosa.jpg', desc: 'Layered pastry with a sweet mawa filling.' },
      { id: 'mawa-buff', name: 'Mawa Buff', cat: 'sweets', img: 'assets/img/m-mawa-buff.jpg', desc: 'Flaky layers with mawa and sliced almonds.' },
      { id: 'anjeer-barfi', name: 'Anjeer Barfi', cat: 'sweets', img: 'assets/img/m-anjeer-barfi.jpg', desc: 'Fig barfi with nuts.' },
      { id: 'sutarfeni', name: 'Suttarfenni', cat: 'sweets', img: 'assets/img/m-sutarfeni.jpg', desc: 'Fine, thread-like sweet with pistachios.' },
      { id: 'besan-laddu', name: 'Besan Laddu', cat: 'sweets', img: 'assets/img/m-besan-laddu.jpg', desc: 'Round laddus made with gram flour.' },

      { id: 'mumbai-mix', name: 'Mumbai Mix', cat: 'farsan', img: 'assets/img/f-mumbai-mix.jpg', desc: 'Our Mumbai special mix chevda.' },
      { id: 'dubai-mix', name: 'Dubai Mix', cat: 'farsan', img: '', desc: 'Our Dubai-style namkeen mix.' },
      { id: 'khari-puri', name: 'Khari Puri', cat: 'farsan', img: 'assets/img/f-khari-puri.jpg', desc: 'Crisp, salted puris.' },
      { id: 'cornflakes-chevda', name: 'Cornflakes Chevda', cat: 'farsan', img: 'assets/img/f-masala-chivda.jpg', desc: 'Crunchy cornflakes chevda with curry leaves.' },
      { id: 'poha-chevda', name: 'Poha Chevda Sweet', cat: 'farsan', img: 'assets/img/f-poha-chevda.jpg', desc: 'Sweet flattened-rice chevda with nuts.' },
      { id: 'farali-chevda', name: 'Farali Chevda', cat: 'farsan', img: 'assets/img/f-farali-chevda.jpg', desc: 'Farali chevda with peanuts.' },
      { id: 'sev-kurmura', name: 'Sev Kurmura', cat: 'farsan', img: 'assets/img/f-sev-kurmura.jpg', desc: 'Puffed rice tossed with sev.' },
      { id: 'bhavnagari', name: 'Bhavnagari', cat: 'farsan', img: 'assets/img/f-bhavnagari.jpg', desc: 'Bhavnagari-style gathiya.' },
      { id: 'medium-sev', name: 'Medium Sev', cat: 'farsan', img: 'assets/img/f-medium-sev.jpg', desc: 'Crisp gram-flour sev, medium thick.' },
      { id: 'papdi', name: 'Papdi', cat: 'farsan', img: 'assets/img/f-papdi.jpg', desc: 'Crisp, flaky papdi.' },
      { id: 'shakkar-para', name: 'Shakkar Para', cat: 'farsan', img: 'assets/img/f-shakkar-para.jpg', desc: 'Crunchy, sweet fried bites.' },
      { id: 'masala-puri', name: 'Masala Puri', cat: 'farsan', img: 'assets/img/f-masala-puri.jpg', desc: 'Crisp puris with masala.' },
      { id: 'potato-chips', name: 'Potato Chips', cat: 'farsan', img: 'assets/img/f-potato-chips.jpg', desc: 'Thin, crisp potato chips.' },
      { id: 'methi-bhaji-puri', name: 'Methi Bhaji Puri', cat: 'farsan', img: 'assets/img/f-methi-bhaji-puri.jpg', desc: 'Crisp puris with methi leaves.' },
      { id: 'thepla-puri', name: 'Thepla Puri', cat: 'farsan', img: 'assets/img/f-thepla-puri.jpg', desc: 'Crisp, thepla-style puris.' },
      { id: 'ratlami-sev', name: 'Ratlami Sev', cat: 'farsan', img: '', desc: 'Spiced gram-flour sev.' },
      { id: 'makhana-mix', name: 'Makhana Mix', cat: 'farsan', img: '', desc: 'Makhana mix with nuts.' },

      { id: 'khari', name: 'Khari', cat: 'bakery', img: 'assets/img/b-khari.jpg', desc: 'Flaky, buttery puff pastry.' },
      { id: 'varkhi', name: 'Varkhi', cat: 'bakery', img: 'assets/img/b-varkhi.jpg', desc: 'Round, buttery and flaky.' },
      { id: 'oats-cookie', name: 'Oats Cookie', cat: 'bakery', img: 'assets/img/b-oats-cookies.jpg', desc: 'Wholesome oats, baked crisp.' },
      { id: 'cake-toast', name: 'Cake Toast', cat: 'bakery', img: 'assets/img/b-cake-toast.jpg', desc: 'Cake slices, baked again until crisp.' },
      { id: 'jeera-makhaniya', name: 'Jeera Makhaniya', cat: 'bakery', img: 'assets/img/b-jeera-makhaniya.jpg', desc: 'Small, round jeera biscuits.' },
      { id: 'french-butter-roll', name: 'French Butter Roll', cat: 'bakery', img: 'assets/img/b-french-butter-roll.jpg', desc: 'Buttery rolled pastry.' },
      { id: 'brun-bread', name: 'Broon Bread', cat: 'bakery', img: 'assets/img/b-brun-bread.jpg', desc: 'Mumbai-style bread with a crisp crust.' },
      { id: 'bombay-bread', name: 'Bombay Bread', cat: 'bakery', img: 'assets/img/b-bombay-bread.jpg', desc: 'Soft Bombay-style pav.' },
      { id: 'vanilla-cream-bun', name: 'Vanilla Cream Bun', cat: 'bakery', img: 'assets/img/b-vanilla-cream-bun.jpg', desc: 'Soft bun with vanilla cream.' },
      { id: 'garlic-naan', name: 'Garlic Naan', cat: 'bakery', img: 'assets/img/b-garlic-naan.jpg', desc: 'Naan topped with garlic and herbs.' },
      { id: 'chocochip-cookies', name: 'Chocochips Cookies', cat: 'bakery', img: 'assets/img/b-chocochips-cookies.jpg', desc: 'Chocolate cookies with choco chips.' },
      { id: 'jeera-cookies', name: 'Jeera Cookies', cat: 'bakery', img: 'assets/img/b-jeera-cookies.jpg', desc: 'Cookies with cumin seeds.' },
      { id: 'doughnuts', name: 'Doughnuts', cat: 'bakery', img: 'assets/img/b-doughnuts.jpg', desc: 'Chocolate-topped doughnuts with sprinkles.' },
      { id: 'almond-coconut-cookies', name: 'Almond Coconut Cookies', cat: 'bakery', img: 'assets/img/b-almond-coconut-cookies.jpg', desc: 'Coconut cookies with an almond on top.' },
      { id: 'shrewsbury-cookies', name: 'Shrewsberry Cookies', cat: 'bakery', img: 'assets/img/b-shrewsbury-cookies.jpg', desc: 'Crumbly butter cookies.' },
      { id: 'pista-besan-cookies', name: 'Pista Besan Cookies', cat: 'bakery', img: 'assets/img/b-pista-besan-cookies.jpg', desc: 'Gram-flour cookies topped with pistachio.' },
      { id: 'chocolate-vanilla-cookies', name: 'Chocolate Vanilla Cookies', cat: 'bakery', img: 'assets/img/b-chocolate-vanilla-cookies.jpg', desc: 'Two-tone chocolate and vanilla cookies.' },
      { id: 'good-day-cookies', name: 'Good Day Cookies', cat: 'bakery', img: 'assets/img/b-good-day-cookies.jpg', desc: 'Ridged butter cookies.' },
      { id: 'palmiers', name: 'Palmiers', cat: 'bakery', img: 'assets/img/b-palmiers.jpg', desc: 'Crisp, curled puff pastry.' },
      { id: 'wheat-toast', name: 'Wheat Toast', cat: 'bakery', img: 'assets/img/b-wheat-toast.jpg', desc: 'Crisp wheat toast.' },
      { id: 'mawa-toast', name: 'Mawa Toast', cat: 'bakery', img: '', desc: 'Crisp toast made with mawa.' },

      { id: 'walnut-brownie', name: 'Walnut Brownie', cat: 'cakes', img: 'assets/img/c-walnut-brownie.jpg', desc: 'Chocolate brownie with walnuts.' },
      { id: 'pastries', name: 'Pastries', cat: 'cakes', img: 'assets/img/c-pastries.jpg', desc: 'Cake slices in several flavours.' },
      { id: 'lotus-biscoff-cheesecake', name: 'Lotus Biscoff Cheese Cake', cat: 'cakes', img: 'assets/img/c-lotus-biscoff-cheesecake.jpg', desc: 'Cheese cake with Biscoff.' },
      { id: 'blueberry-cheesecake', name: 'Blueberry Cheese Cake', cat: 'cakes', img: 'assets/img/c-blueberry-cheesecake.jpg', desc: 'Cheese cake topped with blueberries.' },
      { id: 'triple-mousse-cake', name: 'Tripple Layer Mousse Cake', cat: 'cakes', img: 'assets/img/c-triple-mousse-cake.jpg', desc: 'Three layers of chocolate mousse cake.' },
      { id: 'honey-cake', name: 'Honey Cake', cat: 'cakes', img: 'assets/img/c-honey-cake.jpg', desc: 'Soft honey cake with coconut.' },
      { id: 'mini-cake', name: 'Mini Cake', cat: 'cakes', img: 'assets/img/c-mini-cake.jpg', desc: 'Small, decorated celebration cakes.' },
      { id: 'chocolate-ball-cake', name: 'Chocolate Ball Cake', cat: 'cakes', img: 'assets/img/c-chocolate-ball-cake.jpg', desc: 'Chocolate-coated cake balls with sprinkles.' },
      { id: 'slice-cake', name: 'Slice Cake', cat: 'cakes', img: 'assets/img/c-slice-cake.jpg', desc: 'Loaf cake, cut into slices.' },
      { id: 'cream-cheese-souffle', name: 'Cream Cheese Souffle', cat: 'cakes', img: 'assets/img/c-cream-cheese-souffle.jpg', desc: 'Cream cheese souffle cups.' },
      { id: 'mango-lassi', name: 'Mango Lassi', cat: 'cakes', img: 'assets/img/c-mango-lassi.jpg', desc: 'Sweet yoghurt lassi with mango.' },
      { id: 'blackcurrant-lassi', name: 'Blackcurrant Lassi', cat: 'cakes', img: 'assets/img/c-blackcurrant-lassi.jpg', desc: 'Sweet yoghurt lassi with blackcurrant.' },
      { id: 'pineapple-milkshake', name: 'Pineapple Milkshake', cat: 'cakes', img: 'assets/img/c-pineapple-milkshake.jpg', desc: 'Milkshake with pineapple.' },
      { id: 'strawberry-milkshake', name: 'Strawberry Milkshake', cat: 'cakes', img: 'assets/img/c-strawberry-milkshake.jpg', desc: 'Milkshake with strawberry.' },
      { id: 'milk-cake', name: 'Milk Cake', cat: 'cakes', img: '', desc: 'Soft milk cake.' },
      { id: 'cream-roll', name: 'Cream Roll', cat: 'cakes', img: '', desc: 'Crisp pastry roll filled with cream.' },
      { id: 'fruit-falooda', name: 'Fruit Falooda', cat: 'cakes', img: '', desc: 'Falooda with fresh fruit.' },
    ],

    /* Everything else the client lists (text only, under the menu). Spellings to confirm. */
    more: [
      { label: 'Sweets', items: ['Malai Kesar Badam', 'Malai Blueberry', 'Malai Ghota', 'Salam Pak', 'Mango Barfi', 'Kaju Pak', 'Kesar Pista Pak'] },
      { label: 'Farsan', items: ['Lasan Sev', 'Gathiya'] },
      { label: 'Bakery', items: ['Wheat Khari', 'Rusks', 'Special Kaju Toast', 'Nankhatai', 'Almond Cookies', 'Royal Kaju Cookies', 'Naan'] },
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
