/**
 * SOBERPORT Shared Operations Store (Cafe Administrator & Delivery Rider)
 * Synchronizes orders, payment verifications, menu inventory, categories,
 * review moderation, rider dispatches, and accounts via localStorage.
 * Works alongside existing js/data.js and js/app.js without modifying them.
 */

const PORTAL_KEYS = {
  ORDERS: 'soberport_portal_orders_v1',
  MENU: 'soberport_portal_menu_v1',
  CATEGORIES: 'soberport_portal_categories_v1',
  REVIEWS: 'soberport_portal_reviews_v1',
  RIDERS: 'soberport_portal_riders_v1',
  STAFF: 'soberport_portal_staff_v1',
  ACCOUNTS: 'soberport_portal_accounts_v1',
  ACTIVITY: 'soberport_portal_activity_v1',
  ACTIVE_ADMIN: 'soberport_active_admin_v1',
  ACTIVE_RIDER: 'soberport_active_rider_v1'
};

const ORDER_STATUS_STAGES = [
  'Order Confirmed',
  'Preparing Your Order',
  'Out for Delivery',
  'Delivered'
];

const DEFAULT_STAFF = [
  {
    adminID: 'ADM-01',
    adminName: 'Farih Irfan',
    role: 'Co-Founder & Store Manager',
    email: 'farih@soberport.my',
    phone: '+60 11-2845 9012',
    status: 'Active'
  },
  {
    adminID: 'ADM-02',
    adminName: 'Luffi Hakimi',
    role: 'Head Barista & Inventory',
    email: 'luffi@soberport.my',
    phone: '+60 13-7741 2208',
    status: 'Active'
  },
  {
    adminID: 'ADM-03',
    adminName: 'Haziq Danial',
    role: 'Order & Payment Verification',
    email: 'haziq@soberport.my',
    phone: '+60 17-9320 1145',
    status: 'Active'
  },
  {
    adminID: 'ADM-04',
    adminName: 'Seh Aiman',
    role: 'Operations & Dispatch Lead',
    email: 'seh@soberport.my',
    phone: '+60 19-6102 8834',
    status: 'Active'
  },
  {
    adminID: 'ADM-05',
    adminName: 'Syahir Razak',
    role: 'Customer Experience & Reviews',
    email: 'syahir@soberport.my',
    phone: '+60 14-5120 7791',
    status: 'Active'
  }
];

const DEFAULT_RIDERS = [
  {
    riderID: 'RD-01',
    riderName: 'Nazhim',
    email: 'nazhim@soberport.my',
    phoneNumber: '+60 11-2345 6789',
    vehicleNumber: 'TAF 4821',
    vehicleModel: 'Yamaha Y15ZR',
    zone: 'UMT / Kuala Nerus / Batu Burok',
    status: 'On Delivery',
    onDuty: true
  },
  {
    riderID: 'RD-02',
    riderName: 'Danish Farhan',
    email: 'danish.rider@soberport.my',
    phoneNumber: '+60 11-6230 9182',
    vehicleNumber: 'TBY 7104',
    vehicleModel: 'Honda RS-X 150',
    zone: 'Gong Badak / UniSZA / Losong',
    status: 'Available',
    onDuty: true
  },
  {
    riderID: 'RD-03',
    riderName: 'Haziq Iman',
    email: 'haziq.rider@soberport.my',
    phoneNumber: '+60 19-448 3309',
    vehicleNumber: 'TCG 2950',
    vehicleModel: 'Yamaha LC135',
    zone: 'Kuala Terengganu Town / PB Square',
    status: 'Available',
    onDuty: true
  }
];

const DEFAULT_CATEGORIES = [
  {
    categoryID: 'CAT-01',
    categoryName: 'Signature Sparkling',
    description: 'Our iconic Dirty Sparkling fruit mocktails finished with silky cream cap and chewy jelly.'
  },
  {
    categoryID: 'CAT-02',
    categoryName: 'Sparkling',
    description: 'Crisp, zesty sparkling coolers infused with tropical fruits, fresh mint, and citrus.'
  },
  {
    categoryID: 'CAT-03',
    categoryName: 'Coffee',
    description: 'Bold espresso blends crafted with creamy milk, caramel, chocolate, and mocktail twists.'
  },
  {
    categoryID: 'CAT-04',
    categoryName: 'Matcha',
    description: 'Premium Japanese matcha whisked smooth with milk, strawberry, taro, and Horlicks malt.'
  },
  {
    categoryID: 'CAT-05',
    categoryName: 'Cheesecake',
    description: 'Rich dessert-inspired sips combining fruit blends with velvety cheesecake cream.'
  },
  {
    categoryID: 'CAT-06',
    categoryName: 'Chocolate',
    description: 'Decadent Belgian chocolate, malt, and Ferrero-inspired chilled beverages.'
  }
];

const DEFAULT_SEEDED_CUSTOMERS = [
  {
    accountID: 'CUS-101',
    username: 'Nazhim_Jaybee',
    email: 'nazhim@student.umt.edu.my',
    phone: '+60 11-2345 6789',
    joinedDate: '12 Nov 2026',
    ordersCount: 6,
    status: 'Active'
  },
  {
    accountID: 'CUS-102',
    username: 'Nadine Adelia',
    email: 'nadine.adelia@gmail.com',
    phone: '+60 17-8821 4401',
    joinedDate: '19 Nov 2026',
    ordersCount: 4,
    status: 'Active'
  },
  {
    accountID: 'CUS-103',
    username: 'Aina Sofea',
    email: 'aina.sofea@umt.edu.my',
    phone: '+60 13-5519 2048',
    joinedDate: '02 Dec 2026',
    ordersCount: 3,
    status: 'Active'
  },
  {
    accountID: 'CUS-104',
    username: 'Faris Daniel',
    email: 'faris.daniel@unisza.edu.my',
    phone: '+60 19-7410 6623',
    joinedDate: '09 Dec 2026',
    ordersCount: 2,
    status: 'Active'
  },
  {
    accountID: 'CUS-105',
    username: 'Nurul Izzati',
    email: 'izzati.kt@outlook.com',
    phone: '+60 14-3092 8851',
    joinedDate: '15 Dec 2026',
    ordersCount: 5,
    status: 'Active'
  },
  {
    accountID: 'CUS-106',
    username: 'Syafiq Azman',
    email: 'syafiq.azman@gmail.com',
    phone: '+60 12-9084 1137',
    joinedDate: '20 Dec 2026',
    ordersCount: 2,
    status: 'Active'
  }
];

const DEFAULT_ORDERS = [
  {
    orderNumber: '#SP77204',
    orderDate: '25 Dec 2026, 3:12 PM',
    estimatedDelivery: '20 - 30 mins',
    orderStatus: 'Order Confirmed',
    customer: {
      name: 'Aina Sofea',
      phone: '+60 13-5519 2048',
      address: 'Kolej Kediaman Sheikh Abdul Malek, UMT, 21030 Kuala Nerus, Terengganu',
      remark: 'Call when reaching UMT main guardhouse, extra straws please.'
    },
    delivery: {
      deliveryID: 'DLV-904',
      deliveryOption: 'Priority',
      deliveryFee: 5.50,
      scheduleTime: 'ASAP (20 mins)',
      deliveryStatus: 'Awaiting Preparation',
      assignedRiderID: '',
      handoverNote: '',
      distanceKm: '13.4 km',
      updatedAt: '25 Dec 2026, 3:12 PM'
    },
    payment: {
      paymentID: 'PAY-88204',
      paymentMethod: 'Touch n Go eWallet',
      paymentDate: '25 Dec 2026, 3:12 PM',
      amount: 32.10,
      paymentStatus: 'Pending Verification',
      referenceNo: 'TNG202612250312984',
      bankOrApp: 'Touch ’n Go eWallet (DuitNow QR)',
      proofNote: 'Transfer receipt uploaded by customer — awaiting staff verification.'
    },
    items: [
      {
        id: 'sunkissed-berry',
        menuName: 'Sunkissed Berry',
        size: 'Regular (16oz)',
        sugar: 'Low',
        ice: 'Less Ice',
        addons: ['Brown Sugar Pearls'],
        qty: 1,
        unitPrice: 12.60,
        image: 'assets/drinks/Sunkissed berry.jpeg'
      },
      {
        id: 'matcha-horlick',
        menuName: 'Matcha Horlick',
        size: 'Regular (16oz)',
        sugar: 'Medium',
        ice: 'Normal Ice',
        addons: [],
        qty: 1,
        unitPrice: 14.00,
        image: 'assets/drinks/Matcha Horlick.jpeg'
      }
    ],
    totals: {
      subtotal: 26.60,
      discount: 0,
      deliveryFee: 5.50,
      grandTotal: 32.10
    },
    timeline: [
      { stage: 'Order Confirmed', time: '3:12 PM', actor: 'Customer Checkout' }
    ]
  },
  {
    orderNumber: '#SP77199',
    orderDate: '25 Dec 2026, 2:58 PM',
    estimatedDelivery: '35 - 45 mins',
    orderStatus: 'Order Confirmed',
    customer: {
      name: 'Faris Daniel',
      phone: '+60 19-7410 6623',
      address: 'Blok C, Kampus Gong Badak, UniSZA, 21300 Kuala Nerus, Terengganu',
      remark: 'Please separate ice if possible. Leave at Blok C lobby bench.'
    },
    delivery: {
      deliveryID: 'DLV-903',
      deliveryOption: 'Standard',
      deliveryFee: 3.50,
      scheduleTime: 'Standard (35 mins)',
      deliveryStatus: 'Awaiting Preparation',
      assignedRiderID: '',
      handoverNote: '',
      distanceKm: '11.2 km',
      updatedAt: '25 Dec 2026, 2:58 PM'
    },
    payment: {
      paymentID: 'PAY-88199',
      paymentMethod: 'Online Banking',
      paymentDate: '25 Dec 2026, 2:58 PM',
      amount: 24.21,
      paymentStatus: 'Pending Verification',
      referenceNo: 'FPX-MBB-99102847',
      bankOrApp: 'Maybank2u FPX Instant Transfer',
      proofNote: 'FPX receipt submitted — promo SOBER10 applied.'
    },
    items: [
      {
        id: 'spanish-latte',
        menuName: 'Spanish Latte',
        size: 'Regular (16oz)',
        sugar: 'Low',
        ice: 'Normal Ice',
        addons: ['Extra Espresso Shot'],
        qty: 1,
        unitPrice: 13.00,
        image: 'assets/drinks/Spanish Latte.jpeg'
      },
      {
        id: 'belgian-chocolate',
        menuName: 'Belgian Chocolate',
        size: 'Regular (16oz)',
        sugar: 'Medium',
        ice: 'Less Ice',
        addons: [],
        qty: 1,
        unitPrice: 9.90,
        image: 'assets/drinks/Belgian Chocolate.jpeg'
      }
    ],
    totals: {
      subtotal: 22.90,
      discount: 2.19,
      deliveryFee: 3.50,
      grandTotal: 24.21
    },
    timeline: [
      { stage: 'Order Confirmed', time: '2:58 PM', actor: 'Customer Checkout' }
    ]
  },
  {
    orderNumber: '#SP77192',
    orderDate: '25 Dec 2026, 2:41 PM',
    estimatedDelivery: '20 - 30 mins',
    orderStatus: 'Preparing Your Order',
    customer: {
      name: 'Nurul Izzati',
      phone: '+60 14-3092 8851',
      address: 'No. 18, Lorong 4, Taman Tok Jembal, 21300 Kuala Nerus, Terengganu',
      remark: 'White gate next to surau. Ring bell once.'
    },
    delivery: {
      deliveryID: 'DLV-902',
      deliveryOption: 'Priority',
      deliveryFee: 5.50,
      scheduleTime: 'ASAP (20 mins)',
      deliveryStatus: 'Ready for Pickup',
      assignedRiderID: 'RD-01',
      handoverNote: '',
      distanceKm: '9.8 km',
      updatedAt: '25 Dec 2026, 2:50 PM'
    },
    payment: {
      paymentID: 'PAY-88192',
      paymentMethod: 'Credit / Debit Card',
      paymentDate: '25 Dec 2026, 2:41 PM',
      amount: 40.90,
      paymentStatus: 'Verified',
      referenceNo: 'VISA-4491-8820',
      bankOrApp: 'Visa Debit •••• 4491',
      proofNote: 'Verified automatically via card gateway.'
    },
    items: [
      {
        id: 'lychee-blue-velvet',
        menuName: 'Lychee Blue Velvet',
        size: 'Regular (16oz)',
        sugar: 'Medium',
        ice: 'Normal Ice',
        addons: [],
        qty: 1,
        unitPrice: 11.60,
        image: 'assets/drinks/Lychee bluevelvet.jpeg'
      },
      {
        id: 'caramel-macchiato',
        menuName: 'Caramel Macchiato',
        size: 'Regular (16oz)',
        sugar: 'Low',
        ice: 'Less Ice',
        addons: [],
        qty: 1,
        unitPrice: 10.90,
        image: 'assets/drinks/Caramel Macchiato.jpeg'
      },
      {
        id: 'strawberry-cheesecake',
        menuName: 'Strawberry Cheesecake',
        size: 'Regular (16oz)',
        sugar: 'Medium',
        ice: 'Normal Ice',
        addons: [],
        qty: 1,
        unitPrice: 12.90,
        image: 'assets/drinks/Strawberry cheesecake.jpeg'
      }
    ],
    totals: {
      subtotal: 35.40,
      discount: 0,
      deliveryFee: 5.50,
      grandTotal: 40.90
    },
    timeline: [
      { stage: 'Order Confirmed', time: '2:41 PM', actor: 'Customer Checkout' },
      { stage: 'Preparing Your Order', time: '2:45 PM', actor: 'Haziq Danial (Admin)' }
    ]
  },
  {
    orderNumber: '#SP77188',
    orderDate: '25 Dec 2026, 2:30 PM',
    estimatedDelivery: '35 - 45 mins',
    orderStatus: 'Preparing Your Order',
    customer: {
      name: 'Nazhim_Jaybee',
      phone: '+60 11-2345 6789',
      address: 'Kolej Kediaman UMT, Kuala Nerus, Terengganu',
      remark: 'Less ice, call upon arrival at guardhouse. Paying exact RM30 cash.'
    },
    delivery: {
      deliveryID: 'DLV-901',
      deliveryOption: 'Standard',
      deliveryFee: 3.50,
      scheduleTime: 'Standard (35 mins)',
      deliveryStatus: 'Ready for Pickup',
      assignedRiderID: 'RD-01',
      handoverNote: '',
      distanceKm: '13.1 km',
      updatedAt: '25 Dec 2026, 2:38 PM'
    },
    payment: {
      paymentID: 'PAY-88188',
      paymentMethod: 'Cash on delivery',
      paymentDate: '25 Dec 2026, 2:30 PM',
      amount: 29.30,
      paymentStatus: 'COD Pending',
      referenceNo: 'COD-77188',
      bankOrApp: 'Cash on Delivery (Collect at Doorstep)',
      proofNote: 'Rider to collect RM 29.30 in cash upon handover.'
    },
    items: [
      {
        id: 'ferre-bliss',
        menuName: 'Ferre Bliss',
        size: 'Regular (16oz)',
        sugar: 'Medium',
        ice: 'Less Ice',
        addons: [],
        qty: 1,
        unitPrice: 14.00,
        image: 'assets/drinks/Ferre Bliss.jpeg'
      },
      {
        id: 'havana-current',
        menuName: 'Havana Current',
        size: 'Regular (16oz)',
        sugar: 'Low',
        ice: 'Less Ice',
        addons: ['Brown Sugar Pearls'],
        qty: 1,
        unitPrice: 10.90,
        image: 'assets/drinks/Havana Current.jpeg'
      }
    ],
    totals: {
      subtotal: 25.80,
      discount: 0,
      deliveryFee: 3.50,
      grandTotal: 29.30
    },
    timeline: [
      { stage: 'Order Confirmed', time: '2:30 PM', actor: 'Customer Checkout' },
      { stage: 'Preparing Your Order', time: '2:34 PM', actor: 'Luffi Hakimi (Admin)' }
    ]
  },
  {
    orderNumber: '#SP77186',
    orderDate: '25 Dec 2026, 2:10 PM',
    estimatedDelivery: '15 - 20 mins',
    orderStatus: 'Out for Delivery',
    customer: {
      name: 'Syafiq Azman',
      phone: '+60 12-9084 1137',
      address: 'Level 2, Paya Bunga Square, Jalan Masjid Abidin, 20100 Kuala Terengganu',
      remark: 'Meet near main escalator lobby. Wearing black jersey.'
    },
    delivery: {
      deliveryID: 'DLV-900',
      deliveryOption: 'Order for later',
      deliveryFee: 3.50,
      scheduleTime: 'Scheduled (3:00 PM)',
      deliveryStatus: 'Out for Delivery',
      assignedRiderID: 'RD-01',
      handoverNote: '',
      distanceKm: '2.9 km',
      updatedAt: '25 Dec 2026, 2:45 PM'
    },
    payment: {
      paymentID: 'PAY-88186',
      paymentMethod: 'Touch n Go eWallet',
      paymentDate: '25 Dec 2026, 2:10 PM',
      amount: 26.20,
      paymentStatus: 'Verified',
      referenceNo: 'TNG202612250210441',
      bankOrApp: 'Touch ’n Go eWallet (DuitNow QR)',
      proofNote: 'Verified by Haziq Danial at 2:12 PM.'
    },
    items: [
      {
        id: 'sunkissed-berry',
        menuName: 'Sunkissed Berry',
        size: 'Regular (16oz)',
        sugar: 'Low',
        ice: 'Normal Ice',
        addons: ['Buttercream Foam Cap'],
        qty: 1,
        unitPrice: 14.60,
        image: 'assets/drinks/Sunkissed berry.jpeg'
      },
      {
        id: 'golden-dragon',
        menuName: 'Golden Dragon',
        size: 'Regular (16oz)',
        sugar: 'Medium',
        ice: 'Normal Ice',
        addons: [],
        qty: 1,
        unitPrice: 9.90,
        image: 'assets/drinks/Golden Dragon.jpeg'
      }
    ],
    totals: {
      subtotal: 24.50,
      discount: 1.80,
      deliveryFee: 3.50,
      grandTotal: 26.20
    },
    timeline: [
      { stage: 'Order Confirmed', time: '2:10 PM', actor: 'Customer Checkout' },
      { stage: 'Preparing Your Order', time: '2:18 PM', actor: 'Luffi Hakimi (Admin)' },
      { stage: 'Out for Delivery', time: '2:45 PM', actor: 'Nazhim (RD-01)' }
    ]
  },
  {
    orderNumber: '#SP77174',
    orderDate: '25 Dec 2026, 1:25 PM',
    estimatedDelivery: '50 - 60 mins',
    orderStatus: 'Delivered',
    customer: {
      name: 'Nadine Adelia',
      phone: '+60 17-8821 4401',
      address: 'Lot 204, Jalan Sultan Mahmud, Pantai Batu Burok, 20400 Kuala Terengganu',
      remark: 'Hand over to receptionist at front desk.'
    },
    delivery: {
      deliveryID: 'DLV-899',
      deliveryOption: 'Save',
      deliveryFee: 2.00,
      scheduleTime: 'Save (50 mins)',
      deliveryStatus: 'Delivered',
      assignedRiderID: 'RD-02',
      handoverNote: 'Received directly by Nadine at front desk, drinks cold & sealed.',
      distanceKm: '1.6 km',
      updatedAt: '25 Dec 2026, 2:04 PM'
    },
    payment: {
      paymentID: 'PAY-88174',
      paymentMethod: 'Online Banking',
      paymentDate: '25 Dec 2026, 1:25 PM',
      amount: 25.90,
      paymentStatus: 'Verified',
      referenceNo: 'FPX-CIMB-77401129',
      bankOrApp: 'CIMB Clicks FPX Instant Transfer',
      proofNote: 'Verified by Farih Irfan at 1:27 PM.'
    },
    items: [
      {
        id: 'spanish-latte',
        menuName: 'Spanish Latte',
        size: 'Regular (16oz)',
        sugar: 'Medium',
        ice: 'Normal Ice',
        addons: [],
        qty: 1,
        unitPrice: 12.00,
        image: 'assets/drinks/Spanish Latte.jpeg'
      },
      {
        id: 'sandy-choco-malt',
        menuName: 'Sandy Choco Malt',
        size: 'Regular (16oz)',
        sugar: 'Low',
        ice: 'Less Ice',
        addons: [],
        qty: 1,
        unitPrice: 11.90,
        image: 'assets/drinks/Sandy Choco Malt.jpeg'
      }
    ],
    totals: {
      subtotal: 23.90,
      discount: 0,
      deliveryFee: 2.00,
      grandTotal: 25.90
    },
    timeline: [
      { stage: 'Order Confirmed', time: '1:25 PM', actor: 'Customer Checkout' },
      { stage: 'Preparing Your Order', time: '1:32 PM', actor: 'Farih Irfan (Admin)' },
      { stage: 'Out for Delivery', time: '1:49 PM', actor: 'Danish Farhan (RD-02)' },
      { stage: 'Delivered', time: '2:04 PM', actor: 'Danish Farhan (RD-02)' }
    ]
  }
];

const DEFAULT_PORTAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Nadine Adelia',
    initials: 'NA',
    timeAgo: '2 days ago',
    timestamp: Date.now() - 172800000,
    rating: 5,
    drink: 'Sunkissed Berry',
    comment: 'Loved the drink! Super refreshing and will order again!',
    helpful: 18,
    photo: 'assets/Review 1.jpeg',
    moderationStatus: 'Approved'
  },
  {
    id: 'rev-2',
    name: 'Nazhim_Jaybee',
    initials: 'NJ',
    timeAgo: '4 days ago',
    timestamp: Date.now() - 345600000,
    rating: 5,
    drink: 'Matcha Horlick',
    comment: 'Coffee Latte and Matcha Horlick never miss. Proper beach vibe in a cup!',
    helpful: 24,
    photo: 'assets/Review 2.jpeg',
    moderationStatus: 'Approved'
  },
  {
    id: 'rev-3',
    name: 'Farih & Crew',
    initials: 'FC',
    timeAgo: '1 week ago',
    timestamp: Date.now() - 604800000,
    rating: 5,
    drink: 'Lychee Blue Velvet',
    comment: 'Signature Sparkling with the cream cap is next level. Fast delivery too!',
    helpful: 15,
    photo: 'assets/Review 3.jpeg',
    moderationStatus: 'Approved'
  },
  {
    id: 'rev-4',
    name: 'Aina Sofea',
    initials: 'AS',
    timeAgo: '18 mins ago',
    timestamp: Date.now() - 1080000,
    rating: 5,
    drink: 'Spanish Latte',
    comment: 'Rider reached UMT guardhouse super fast and the seal held up with zero spills!',
    helpful: 3,
    photo: 'assets/drinks/Spanish Latte.jpeg',
    moderationStatus: 'Pending'
  },
  {
    id: 'rev-5',
    name: 'Faris Daniel',
    initials: 'FD',
    timeAgo: '42 mins ago',
    timestamp: Date.now() - 2520000,
    rating: 4,
    drink: 'Belgian Chocolate',
    comment: 'Rich chocolate flavor! Would love an option for extra large cup size next time.',
    helpful: 2,
    photo: 'assets/drinks/Belgian Chocolate.jpeg',
    moderationStatus: 'Pending'
  },
  {
    id: 'rev-6',
    name: 'Anonymous Promo Bot',
    initials: 'AP',
    timeAgo: '3 hours ago',
    timestamp: Date.now() - 10800000,
    rating: 1,
    drink: 'General',
    comment: 'Click here for free voucher links spam!!! www.fake-promo.example',
    helpful: 0,
    photo: 'assets/drinks/Sober Mocktail.jpeg',
    moderationStatus: 'Denied'
  }
];

function nowTimeLabel() {
  return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function nowFullTimestamp() {
  const now = new Date();
  return (
    now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) +
    ', ' +
    now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  );
}

const PortalStore = {
  init() {
    if (!localStorage.getItem(PORTAL_KEYS.STAFF)) {
      localStorage.setItem(PORTAL_KEYS.STAFF, JSON.stringify(DEFAULT_STAFF));
    }
    if (!localStorage.getItem(PORTAL_KEYS.RIDERS)) {
      localStorage.setItem(PORTAL_KEYS.RIDERS, JSON.stringify(DEFAULT_RIDERS));
    }
    if (!localStorage.getItem(PORTAL_KEYS.CATEGORIES)) {
      localStorage.setItem(PORTAL_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
    }
    if (!localStorage.getItem(PORTAL_KEYS.MENU)) {
      const baseMenu = (typeof SOBERPORT_MENU !== 'undefined' ? SOBERPORT_MENU : []).map(
        (drink, idx) => ({
          ...drink,
          menuID: 'MNU-' + String(idx + 1).padStart(3, '0'),
          availability: true,
          stockCount: idx % 5 === 0 ? 14 : 32
        })
      );
      localStorage.setItem(PORTAL_KEYS.MENU, JSON.stringify(baseMenu));
    }
    if (!localStorage.getItem(PORTAL_KEYS.ORDERS)) {
      localStorage.setItem(PORTAL_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
    }
    if (!localStorage.getItem(PORTAL_KEYS.REVIEWS)) {
      localStorage.setItem(PORTAL_KEYS.REVIEWS, JSON.stringify(DEFAULT_PORTAL_REVIEWS));
    }
    if (!localStorage.getItem(PORTAL_KEYS.ACCOUNTS)) {
      localStorage.setItem(PORTAL_KEYS.ACCOUNTS, JSON.stringify(DEFAULT_SEEDED_CUSTOMERS));
    }
    if (!localStorage.getItem(PORTAL_KEYS.ACTIVITY)) {
      localStorage.setItem(
        PORTAL_KEYS.ACTIVITY,
        JSON.stringify([
          {
            id: 'act-1',
            time: '3:12 PM',
            actor: 'System',
            role: 'Order',
            message: 'New order #SP77204 placed by Aina Sofea (Touch n Go eWallet — pending proof check).'
          },
          {
            id: 'act-2',
            time: '2:58 PM',
            actor: 'System',
            role: 'Order',
            message: 'New order #SP77199 placed by Faris Daniel (Online Banking FPX).'
          },
          {
            id: 'act-3',
            time: '2:45 PM',
            actor: 'Nazhim (RD-01)',
            role: 'Rider',
            message: 'Updated #SP77186 status to Out for Delivery toward Paya Bunga Square.'
          },
          {
            id: 'act-4',
            time: '2:04 PM',
            actor: 'Danish Farhan (RD-02)',
            role: 'Rider',
            message: 'Completed delivery #SP77174 for Nadine Adelia at Pantai Batu Burok.'
          }
        ])
      );
    }

    this.ensurePrimaryRiderProfile();
    this.syncLatestCustomerCheckout();
    this.syncCustomerReviews();
    this.syncRegisteredUsers();
  },

  ensurePrimaryRiderProfile() {
    const riders = this.getRiders();
    const rd1 = riders.find((r) => r.riderID === 'RD-01');
    if (rd1 && rd1.email !== 'nazhim@soberport.my') {
      rd1.riderName = 'Nazhim';
      rd1.email = 'nazhim@soberport.my';
      rd1.phoneNumber = '+60 11-2345 6789';
      this.saveRiders(riders);
    }
  },

  /**
   * Automatically ingests any real order created by the customer on payment.html
   * into the shared Admin/Rider order queue without altering payment.html!
   */
  syncLatestCustomerCheckout() {
    try {
      const lastOrderKey = typeof ORDER_STORAGE_KEY !== 'undefined' ? ORDER_STORAGE_KEY : 'soberport_last_order_v2';
      const raw = JSON.parse(localStorage.getItem(lastOrderKey) || 'null');
      if (!raw || !raw.orderNumber) return;

      const orders = this.getOrders();
      if (orders.some((o) => o.orderNumber === raw.orderNumber)) return;

      const isCOD = (raw.paymentMethod || '').toLowerCase().includes('cash');
      const isCard = (raw.paymentMethod || '').toLowerCase().includes('card');
      const grandTotal = Number(raw.totals?.grandTotal || 0);

      const imported = {
        orderNumber: raw.orderNumber,
        orderDate: raw.orderDate || nowFullTimestamp(),
        estimatedDelivery: raw.estimatedDelivery || '20 - 30 mins',
        orderStatus: 'Order Confirmed',
        customer: {
          name: raw.customer?.name || 'Soberport Customer',
          phone: raw.customer?.phone || '+60 11-2345 6789',
          address: raw.customer?.address || 'Kuala Terengganu',
          remark: raw.customer?.remark || 'No remarks provided'
        },
        delivery: {
          deliveryID: 'DLV-' + Math.floor(905 + Math.random() * 90),
          deliveryOption: raw.deliverySpeed || 'Priority',
          deliveryFee: Number(raw.totals?.deliveryFee || 5.5),
          scheduleTime: raw.estimatedDelivery || 'ASAP',
          deliveryStatus: 'Awaiting Preparation',
          assignedRiderID: '',
          handoverNote: '',
          distanceKm: '6.5 km',
          updatedAt: raw.orderDate || nowFullTimestamp()
        },
        payment: {
          paymentID: 'PAY-' + raw.orderNumber.replace(/[^0-9]/g, ''),
          paymentMethod: raw.paymentMethod || 'Touch n Go eWallet',
          paymentDate: raw.orderDate || nowFullTimestamp(),
          amount: grandTotal,
          paymentStatus: isCOD ? 'COD Pending' : isCard ? 'Verified' : 'Pending Verification',
          referenceNo: 'WEB-' + Date.now().toString().slice(-8),
          bankOrApp: raw.paymentMethod || 'Online Checkout',
          proofNote: isCOD
            ? `Collect ${formatRM(grandTotal)} cash at doorstep.`
            : 'Submitted via Soberport web checkout.'
        },
        items: (raw.totals?.items || []).map((item) => ({
          id: item.id,
          menuName: item.menuName || item.name || 'Soberport Drink',
          size: 'Regular (16oz)',
          sugar: item.sugar || 'Medium',
          ice: 'Normal Ice',
          addons: item.addons || item.toppings || [],
          qty: item.qty || 1,
          unitPrice: Number(item.unitPrice || item.price || 10.9),
          image: item.image || 'assets/drinks/Spanish Latte.jpeg'
        })),
        totals: {
          subtotal: Number(raw.totals?.subtotal || grandTotal),
          discount: Number(raw.totals?.discount || 0),
          deliveryFee: Number(raw.totals?.deliveryFee || 5.5),
          grandTotal
        },
        timeline: [
          { stage: 'Order Confirmed', time: nowTimeLabel(), actor: 'Live Storefront Checkout' }
        ]
      };

      orders.unshift(imported);
      this.saveOrders(orders);
      this.logActivity('Storefront', 'Order', `Live customer order ${imported.orderNumber} received from ${imported.customer.name}.`);
    } catch (e) {}
  },

  syncCustomerReviews() {
    try {
      const reviewKey = typeof REVIEWS_STORAGE_KEY !== 'undefined' ? REVIEWS_STORAGE_KEY : 'soberport_reviews_v2';
      const customerReviews = JSON.parse(localStorage.getItem(reviewKey) || '[]');
      if (!Array.isArray(customerReviews) || customerReviews.length === 0) return;

      const portalReviews = this.getReviews();
      let changed = false;
      customerReviews.forEach((cr) => {
        if (!portalReviews.some((pr) => pr.id === cr.id)) {
          portalReviews.unshift({
            ...cr,
            drink: cr.drink || 'Customer Order',
            moderationStatus: 'Pending'
          });
          changed = true;
        }
      });
      if (changed) {
        this.saveReviews(portalReviews);
      }
    } catch (e) {}
  },

  syncRegisteredUsers() {
    try {
      const usersKey = typeof USERS_STORAGE_KEY !== 'undefined' ? USERS_STORAGE_KEY : 'soberport_users_v2';
      const rawUsers = JSON.parse(localStorage.getItem(usersKey) || '[]');
      if (!Array.isArray(rawUsers) || rawUsers.length === 0) return;

      const accounts = this.getCustomers();
      let changed = false;
      rawUsers.forEach((u, idx) => {
        if (u.email && !accounts.some((a) => a.email.toLowerCase() === u.email.toLowerCase())) {
          accounts.unshift({
            accountID: 'CUS-' + (200 + idx),
            username: u.username || u.email.split('@')[0],
            email: u.email,
            phone: u.phone || '+60 11-0000 0000',
            joinedDate: 'Just Registered',
            ordersCount: 0,
            status: 'Active'
          });
          changed = true;
        }
      });
      if (changed) {
        localStorage.setItem(PORTAL_KEYS.ACCOUNTS, JSON.stringify(accounts));
      }
    } catch (e) {}
  },

  getOrders() {
    try {
      return JSON.parse(localStorage.getItem(PORTAL_KEYS.ORDERS) || '[]');
    } catch (e) {
      return [];
    }
  },

  saveOrders(orders) {
    localStorage.setItem(PORTAL_KEYS.ORDERS, JSON.stringify(orders));
  },

  getMenu() {
    try {
      return JSON.parse(localStorage.getItem(PORTAL_KEYS.MENU) || '[]');
    } catch (e) {
      return [];
    }
  },

  saveMenu(menu) {
    localStorage.setItem(PORTAL_KEYS.MENU, JSON.stringify(menu));
  },

  getCategories() {
    try {
      return JSON.parse(localStorage.getItem(PORTAL_KEYS.CATEGORIES) || '[]');
    } catch (e) {
      return [];
    }
  },

  saveCategories(categories) {
    localStorage.setItem(PORTAL_KEYS.CATEGORIES, JSON.stringify(categories));
  },

  getReviews() {
    try {
      return JSON.parse(localStorage.getItem(PORTAL_KEYS.REVIEWS) || '[]');
    } catch (e) {
      return [];
    }
  },

  saveReviews(reviews) {
    localStorage.setItem(PORTAL_KEYS.REVIEWS, JSON.stringify(reviews));
    // Sync approved reviews back into the customer-facing review feed
    try {
      const reviewKey = typeof REVIEWS_STORAGE_KEY !== 'undefined' ? REVIEWS_STORAGE_KEY : 'soberport_reviews_v2';
      const approved = reviews
        .filter((r) => r.moderationStatus === 'Approved')
        .map(({ moderationStatus, drink, ...rest }) => rest);
      if (approved.length > 0) {
        localStorage.setItem(reviewKey, JSON.stringify(approved));
      }
    } catch (e) {}
  },

  getRiders() {
    try {
      return JSON.parse(localStorage.getItem(PORTAL_KEYS.RIDERS) || '[]');
    } catch (e) {
      return [];
    }
  },

  saveRiders(riders) {
    localStorage.setItem(PORTAL_KEYS.RIDERS, JSON.stringify(riders));
  },

  getStaff() {
    try {
      return JSON.parse(localStorage.getItem(PORTAL_KEYS.STAFF) || '[]');
    } catch (e) {
      return [];
    }
  },

  getCustomers() {
    try {
      return JSON.parse(localStorage.getItem(PORTAL_KEYS.ACCOUNTS) || '[]');
    } catch (e) {
      return [];
    }
  },

  saveCustomers(customers) {
    localStorage.setItem(PORTAL_KEYS.ACCOUNTS, JSON.stringify(customers));
  },

  getActivity() {
    try {
      return JSON.parse(localStorage.getItem(PORTAL_KEYS.ACTIVITY) || '[]');
    } catch (e) {
      return [];
    }
  },

  logActivity(actor, role, message) {
    const log = this.getActivity();
    log.unshift({
      id: 'act-' + Date.now(),
      time: nowTimeLabel(),
      actor,
      role,
      message
    });
    localStorage.setItem(PORTAL_KEYS.ACTIVITY, JSON.stringify(log.slice(0, 30)));
  },

  getActiveAdmin() {
    const id = localStorage.getItem(PORTAL_KEYS.ACTIVE_ADMIN) || 'ADM-01';
    const staff = this.getStaff();
    return staff.find((s) => s.adminID === id) || staff[0] || DEFAULT_STAFF[0];
  },

  setActiveAdmin(adminID) {
    localStorage.setItem(PORTAL_KEYS.ACTIVE_ADMIN, adminID);
  },

  getActiveRider() {
    const id = localStorage.getItem(PORTAL_KEYS.ACTIVE_RIDER) || 'RD-01';
    const riders = this.getRiders();
    return riders.find((r) => r.riderID === id) || riders[0] || DEFAULT_RIDERS[0];
  },

  setActiveRider(riderID) {
    localStorage.setItem(PORTAL_KEYS.ACTIVE_RIDER, riderID);
  },

  /* ==================== CLASS DIAGRAM OPERATIONS ==================== */

  // Payment.verifyPayment()
  verifyPayment(orderNumber, newPaymentStatus, note) {
    const orders = this.getOrders();
    const order = orders.find((o) => o.orderNumber === orderNumber);
    if (!order) return null;

    const admin = this.getActiveAdmin();
    order.payment.paymentStatus = newPaymentStatus;
    order.payment.proofNote =
      note ||
      (newPaymentStatus === 'Verified'
        ? `Verified by ${admin.adminName} (${admin.adminID}) at ${nowTimeLabel()}.`
        : `Flagged by ${admin.adminName} (${admin.adminID}) at ${nowTimeLabel()}.`);

    this.saveOrders(orders);
    this.logActivity(
      `${admin.adminName} (${admin.adminID})`,
      'Payment',
      `Marked payment ${order.payment.paymentID} (${orderNumber}) as ${newPaymentStatus}.`
    );
    return order;
  },

  // Order.updateStatus(status)
  updateOrderStatus(orderNumber, newStatus, actorLabel) {
    const orders = this.getOrders();
    const order = orders.find((o) => o.orderNumber === orderNumber);
    if (!order) return null;

    const actor = actorLabel || `${this.getActiveAdmin().adminName} (Admin)`;
    order.orderStatus = newStatus;
    order.delivery.updatedAt = nowFullTimestamp();

    if (newStatus === 'Preparing Your Order' && order.delivery.deliveryStatus === 'Awaiting Preparation') {
      order.delivery.deliveryStatus = order.delivery.assignedRiderID ? 'Ready for Pickup' : 'Preparing';
    } else if (newStatus === 'Out for Delivery') {
      order.delivery.deliveryStatus = 'Out for Delivery';
    } else if (newStatus === 'Delivered') {
      order.delivery.deliveryStatus = 'Delivered';
      if (order.payment.paymentStatus === 'COD Pending') {
        order.payment.paymentStatus = 'COD Collected';
      }
    }

    order.timeline = order.timeline || [];
    order.timeline.push({ stage: newStatus, time: nowTimeLabel(), actor });

    this.saveOrders(orders);
    this.refreshRiderStatuses();
    this.logActivity(actor, 'Order', `Updated order ${orderNumber} status to "${newStatus}".`);
    return order;
  },

  // Delivery.arrangeDelivery()
  arrangeDelivery(orderNumber, riderID) {
    const orders = this.getOrders();
    const order = orders.find((o) => o.orderNumber === orderNumber);
    const rider = this.getRiders().find((r) => r.riderID === riderID);
    if (!order || !rider) return null;

    const admin = this.getActiveAdmin();
    order.delivery.assignedRiderID = riderID;
    order.delivery.deliveryStatus =
      order.orderStatus === 'Out for Delivery'
        ? 'Out for Delivery'
        : order.orderStatus === 'Delivered'
        ? 'Delivered'
        : 'Ready for Pickup';
    order.delivery.updatedAt = nowFullTimestamp();

    if (order.orderStatus === 'Order Confirmed') {
      order.orderStatus = 'Preparing Your Order';
      order.timeline.push({
        stage: 'Preparing Your Order',
        time: nowTimeLabel(),
        actor: `${admin.adminName} (Admin)`
      });
    }

    this.saveOrders(orders);
    this.refreshRiderStatuses();
    this.logActivity(
      `${admin.adminName} (${admin.adminID})`,
      'Dispatch',
      `Dispatched ${orderNumber} (${order.delivery.deliveryID}) to rider ${rider.riderName} (${rider.riderID}).`
    );
    return order;
  },

  // DeliveryRider.updateDeliveryStatus() & completeDelivery()
  updateDeliveryStatus(orderNumber, newStatus, handoverNote, codCollected) {
    const orders = this.getOrders();
    const order = orders.find((o) => o.orderNumber === orderNumber);
    if (!order) return null;

    const rider = this.getActiveRider();
    const actor = `${rider.riderName} (${rider.riderID})`;

    if (!order.delivery.assignedRiderID) {
      order.delivery.assignedRiderID = rider.riderID;
    }

    order.orderStatus = newStatus;
    order.delivery.deliveryStatus = newStatus;
    order.delivery.updatedAt = nowFullTimestamp();

    if (handoverNote) {
      order.delivery.handoverNote = handoverNote;
    }

    if (newStatus === 'Delivered' && (codCollected || order.payment.paymentStatus === 'COD Pending')) {
      order.payment.paymentStatus = 'COD Collected';
      order.payment.proofNote = `COD ${formatRM(order.payment.amount)} collected by ${actor} at ${nowTimeLabel()}.`;
    }

    order.timeline = order.timeline || [];
    order.timeline.push({ stage: newStatus, time: nowTimeLabel(), actor });

    this.saveOrders(orders);
    this.refreshRiderStatuses();
    this.logActivity(actor, 'Rider', `Marked ${orderNumber} as "${newStatus}".`);
    return order;
  },

  refreshRiderStatuses() {
    const orders = this.getOrders();
    const riders = this.getRiders();
    riders.forEach((r) => {
      if (!r.onDuty) {
        r.status = 'Off Duty';
      } else {
        const hasActive = orders.some(
          (o) =>
            o.delivery.assignedRiderID === r.riderID &&
            o.orderStatus === 'Out for Delivery'
        );
        r.status = hasActive ? 'On Delivery' : 'Available';
      }
    });
    this.saveRiders(riders);
  },

  toggleRiderDuty(riderID) {
    const riders = this.getRiders();
    const rider = riders.find((r) => r.riderID === riderID);
    if (!rider) return null;
    rider.onDuty = !rider.onDuty;
    rider.status = rider.onDuty ? 'Available' : 'Off Duty';
    this.saveRiders(riders);
    this.refreshRiderStatuses();
    this.logActivity(
      `${rider.riderName} (${rider.riderID})`,
      'Rider',
      `Switched shift status to ${rider.onDuty ? 'On Duty' : 'Off Duty'}.`
    );
    return rider;
  },

  // CafeAdministrator.manageMenu()
  upsertMenuItem(item) {
    const menu = this.getMenu();
    const existingIdx = menu.findIndex((m) => m.id === item.id);
    const admin = this.getActiveAdmin();

    if (existingIdx > -1) {
      menu[existingIdx] = { ...menu[existingIdx], ...item };
      this.logActivity(`${admin.adminName}`, 'Menu', `Updated menu item "${item.menuName}" (${formatRM(item.price)}).`);
    } else {
      const nextNum = menu.length + 1;
      const newItem = {
        id: item.id || item.menuName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-3),
        menuID: 'MNU-' + String(nextNum).padStart(3, '0'),
        menuName: item.menuName,
        category: item.category,
        price: Number(item.price),
        popular: Boolean(item.featuredTag),
        featuredTag: item.featuredTag || '',
        description: item.description || 'Crafted fresh to order at Soberport Pantai Batu Burok.',
        image: item.image || 'assets/drinks/Spanish Latte.jpeg',
        fallbackGradient: 'linear-gradient(135deg, #D14924 0%, #E89D31 100%)',
        emoji: '🥤',
        availability: item.availability !== false,
        stockCount: Number(item.stockCount ?? 25)
      };
      menu.unshift(newItem);
      this.logActivity(`${admin.adminName}`, 'Menu', `Added new drink "${newItem.menuName}" to ${newItem.category}.`);
    }

    this.saveMenu(menu);
    return menu;
  },

  toggleMenuAvailability(id) {
    const menu = this.getMenu();
    const target = menu.find((m) => m.id === id);
    if (!target) return null;
    target.availability = !target.availability;
    if (!target.availability) {
      target.stockCount = 0;
    } else if (target.stockCount === 0) {
      target.stockCount = 20;
    }
    this.saveMenu(menu);
    this.logActivity(
      `${this.getActiveAdmin().adminName}`,
      'Inventory',
      `Marked "${target.menuName}" as ${target.availability ? 'In Stock' : 'Out of Stock'}.`
    );
    return target;
  },

  deleteMenuItem(id) {
    const menu = this.getMenu();
    const target = menu.find((m) => m.id === id);
    const updated = menu.filter((m) => m.id !== id);
    this.saveMenu(updated);
    if (target) {
      this.logActivity(`${this.getActiveAdmin().adminName}`, 'Menu', `Removed "${target.menuName}" from catalog.`);
    }
    return updated;
  },

  // DrinkCategory management
  upsertCategory(cat) {
    const categories = this.getCategories();
    const idx = categories.findIndex((c) => c.categoryID === cat.categoryID);
    const admin = this.getActiveAdmin();

    if (idx > -1) {
      const oldName = categories[idx].categoryName;
      categories[idx] = { ...categories[idx], ...cat };
      if (oldName !== cat.categoryName) {
        const menu = this.getMenu().map((m) =>
          m.category === oldName ? { ...m, category: cat.categoryName } : m
        );
        this.saveMenu(menu);
      }
      this.logActivity(`${admin.adminName}`, 'Category', `Updated drink category "${cat.categoryName}".`);
    } else {
      const newCat = {
        categoryID: 'CAT-' + String(categories.length + 1).padStart(2, '0'),
        categoryName: cat.categoryName,
        description: cat.description || 'Handcrafted Soberport beverage collection.'
      };
      categories.push(newCat);
      this.logActivity(`${admin.adminName}`, 'Category', `Created new category "${newCat.categoryName}".`);
    }

    this.saveCategories(categories);
    return categories;
  },

  deleteCategory(categoryID) {
    const categories = this.getCategories();
    const target = categories.find((c) => c.categoryID === categoryID);
    const updated = categories.filter((c) => c.categoryID !== categoryID);
    this.saveCategories(updated);
    if (target) {
      this.logActivity(`${this.getActiveAdmin().adminName}`, 'Category', `Deleted category "${target.categoryName}".`);
    }
    return updated;
  },

  // CafeAdministrator.moderateReview()
  moderateReview(reviewId, moderationStatus) {
    const reviews = this.getReviews();
    const rev = reviews.find((r) => r.id === reviewId);
    if (!rev) return null;
    rev.moderationStatus = moderationStatus;
    this.saveReviews(reviews);
    this.logActivity(
      `${this.getActiveAdmin().adminName}`,
      'Review',
      `Set review by ${rev.name} to "${moderationStatus}".`
    );
    return rev;
  },

  // CafeAdministrator.manageAccount()
  toggleCustomerStatus(accountID) {
    const customers = this.getCustomers();
    const target = customers.find((c) => c.accountID === accountID);
    if (!target) return null;
    target.status = target.status === 'Active' ? 'Suspended' : 'Active';
    this.saveCustomers(customers);
    this.logActivity(
      `${this.getActiveAdmin().adminName}`,
      'Account',
      `Set customer ${target.username} (${accountID}) to ${target.status}.`
    );
    return target;
  },

  addRider(rider) {
    const riders = this.getRiders();
    const nextNum = riders.length + 1;
    const newRider = {
      riderID: 'RD-' + String(nextNum).padStart(2, '0'),
      riderName: rider.riderName,
      email: rider.email,
      phoneNumber: rider.phoneNumber,
      vehicleNumber: rider.vehicleNumber.toUpperCase(),
      vehicleModel: rider.vehicleModel || 'Motorcycle',
      zone: rider.zone || 'Kuala Terengganu',
      status: 'Available',
      onDuty: true
    };
    riders.push(newRider);
    this.saveRiders(riders);
    this.logActivity(
      `${this.getActiveAdmin().adminName}`,
      'Account',
      `Registered new delivery rider ${newRider.riderName} (${newRider.riderID}).`
    );
    return newRider;
  },

  resetDemoData() {
    Object.values(PORTAL_KEYS).forEach((k) => localStorage.removeItem(k));
    this.init();
  }
};

PortalStore.init();
