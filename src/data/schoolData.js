export const NAV_ITEMS = [
  { id: 'home', label: 'Home', color: '#7c3aed', icon: 'Home', sectionId: 'top' },
  { id: 'about', label: 'About Us', color: '#fbbf24', icon: 'Users', sectionId: 'welcome' },
  { id: 'programs', label: 'Programs', color: '#65a30d', icon: 'BookOpen', sectionId: 'programs' },
  { id: 'classes', label: 'Classes', color: '#2dd4bf', icon: 'GraduationCap', sectionId: 'programs' },
  { id: 'gallery', label: 'Gallery', color: '#f43f5e', icon: 'Image', sectionId: 'gallery' },
  { id: 'blog', label: 'Blog', color: '#f97316', icon: 'FileText', sectionId: 'blog' },
  { id: 'contact', label: 'Contact', color: '#3b82f6', icon: 'Mail', sectionId: 'footer' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    titlePrefix: 'Nurturing young',
    titleMiddle: 'minds for a',
    titleHighlight: 'brighter tomorrow',
    subtitle:
      'A perfect place for your child to learn, grow, explore and shine every day.',
    image: '/images/hero-kids.jpg',
    alt: 'Smiling teacher guiding two children playing with colorful wooden blocks',
  },
  {
    id: 2,
    titlePrefix: 'Creative play',
    titleMiddle: 'building skills for',
    titleHighlight: 'curious learners',
    subtitle:
      'Hands-on arts, music, storytelling, and joyful discovery in a safe campus.',
    image: '/images/card-prek.jpg',
    alt: 'Children doing creative arts and crafts together',
  },
  {
    id: 3,
    titlePrefix: 'Caring teachers',
    titleMiddle: 'supporting every',
    titleHighlight: 'little milestone',
    subtitle:
      'Small class sizes and personalized attention for ages 2 through 6.',
    image: '/images/welcome-circle.jpg',
    alt: 'Teacher sitting in a circle reading with young students',
  },
  {
    id: 4,
    titlePrefix: 'Joyful outdoors',
    titleMiddle: 'adventure and',
    titleHighlight: 'lifelong friendships',
    subtitle:
      'Active outdoor play, nature walks, and seasonal camps kids love.',
    image: '/images/news-summer-camp.jpg',
    alt: 'Children playing with a rainbow parachute on a sunny lawn',
  },
];

export const HERO_FEATURES = [
  {
    id: 'safe',
    label: 'Safe & Secure Environment',
    color: '#22c55e',
    bg: '#dcfce7',
    icon: 'Leaf',
  },
  {
    id: 'teachers',
    label: 'Experienced Teachers',
    color: '#f43f5e',
    bg: '#ffe4e6',
    icon: 'UserCheck',
  },
  {
    id: 'play',
    label: 'Play, Learn & Grow Together',
    color: '#f97316',
    bg: '#ffedd5',
    icon: 'HeartHandshake',
  },
];

export const PROGRAM_CARDS = [
  {
    id: 'why-us',
    title: 'Why Choose Us',
    subtitle: 'Our Advantages',
    availability: 'Touring Now',
    description:
      'We provide a safe, fun and stimulating environment where children love to learn and grow.',
    image: '/images/card-why-us.jpg',
    gradient: 'linear-gradient(180deg, #8b5cf6 0%, #6d28d9 100%)',
    accent: '#7c3aed',
    highlights: [
      '1:6 teacher-to-student ratio for personal attention',
      'CCTV-monitored campus & certified child-safe classrooms',
      'Daily parent photo & milestone updates',
      'Nutritious snacks and sensory-rich play zones',
    ],
  },
  {
    id: 'play-school',
    title: 'Play School',
    subtitle: 'Ages 2-3 Years',
    availability: '3 Spots Left',
    description:
      'Fun-filled activities to build confidence, creativity and social skills.',
    image: '/images/card-playschool.jpg',
    gradient: 'linear-gradient(180deg, #fb923c 0%, #ea580c 100%)',
    accent: '#f97316',
    highlights: [
      'Sensory play, music, and rhythm circles',
      'Fine & gross motor skill development',
      'Gentle social bonding & sharing habits',
      'Flexible morning & half-day schedules',
    ],
  },
  {
    id: 'pre-k',
    title: 'Pre-K Program',
    subtitle: 'Ages 3-5 Years',
    availability: 'Spots Open',
    description:
      'Hands-on learning that prepares your child for kindergarten and beyond.',
    image: '/images/card-prek.jpg',
    gradient: 'linear-gradient(180deg, #84cc16 0%, #4d7c0f 100%)',
    accent: '#65a30d',
    highlights: [
      'Early phonics, storytelling & pre-math concepts',
      'STEAM discovery stations & art studio time',
      'Outdoor gardening & nature exploration',
      'Confidence-building show-and-tell sessions',
    ],
  },
  {
    id: 'early-scholars',
    title: 'Early Scholars',
    subtitle: 'Ages 5+ Years',
    availability: '5 Spots Left',
    description:
      'A strong foundation in academics with focus on holistic development.',
    image: '/images/card-kindergarten.jpg',
    gradient: 'linear-gradient(180deg, #38bdf8 0%, #2563eb 100%)',
    accent: '#3b82f6',
    highlights: [
      'Structured reading, writing & numeracy readiness',
      'Science experiments & problem-solving projects',
      'Social-emotional learning & teamwork',
      'Smooth transition to elementary school',
    ],
  },
];

export const NEWS_EVENTS = [
  {
    id: 'summer-camp',
    date: '20 May, 2026',
    title: 'Summer Camp 2026',
    summary: 'Exciting activities, outdoor fun & creative workshops for kids.',
    image: '/images/news-summer-camp.jpg',
    fullContent:
      'Our 6-week Summer Camp 2026 features water play days, rainbow parachute games, pottery & painting workshops, nature scavenger hunts, and weekly themed dress-up Fridays for ages 3–7.',
  },
  {
    id: 'parent-workshop',
    date: '05 May, 2026',
    title: 'Parent Workshop',
    summary: 'Join our upcoming workshop on positive parenting & child growth.',
    image: '/images/news-parent-workshop.jpg',
    fullContent:
      'Led by our lead early-childhood educators, this interactive Saturday morning session explores positive communication, building bedtime & reading routines, and supporting emotional resilience at home.',
  },
];

export const GALLERY_MOMENTS = [
  { id: 1, caption: 'Building & Block Play', image: '/images/hero-kids.jpg' },
  { id: 2, caption: 'Creative Finger Painting', image: '/images/card-kindergarten.jpg' },
  { id: 3, caption: 'Toddler Discovery Table', image: '/images/card-playschool.jpg' },
  { id: 4, caption: 'Sunny Lawn Parachute Fun', image: '/images/news-summer-camp.jpg' },
  { id: 5, caption: 'Arts & Crafts Together', image: '/images/card-prek.jpg' },
  { id: 6, caption: 'Morning Story Circle', image: '/images/welcome-circle.jpg' },
];

export const DAILY_ROUTINE = [
  { time: '8:30 AM', title: 'Warm Welcome & Free Play', color: '#7c3aed' },
  { time: '9:30 AM', title: 'Morning Circle, Songs & Storytelling', color: '#f97316' },
  { time: '10:30 AM', title: 'Healthy Snack & Garden Play', color: '#65a30d' },
  { time: '11:30 AM', title: 'Creative Arts, Blocks & STEAM', color: '#3b82f6' },
  { time: '12:30 PM', title: 'Lunch & Cozy Rest Time', color: '#ec4899' },
  { time: '2:00 PM', title: 'Music, Movement & Pick-Up', color: '#14b8a6' },
];

export const TUITION_PLANS = {
  'play-school': {
    label: 'Play School (Ages 2-3)',
    ratio: '1:5 Teacher Ratio',
    half: '$420 / mo',
    full: '$680 / mo',
    extended: '$820 / mo',
  },
  'pre-k': {
    label: 'Pre-K Program (Ages 3-5)',
    ratio: '1:6 Teacher Ratio',
    half: '$460 / mo',
    full: '$740 / mo',
    extended: '$890 / mo',
  },
  'early-scholars': {
    label: 'Early Scholars (Ages 5+)',
    ratio: '1:8 Teacher Ratio',
    half: '$490 / mo',
    full: '$790 / mo',
    extended: '$940 / mo',
  },
};

export const TESTIMONIALS = [
  {
    id: 1,
    parent: 'Maya & Arjun Patel',
    program: 'Pre-K Parents',
    quote:
      'Our son runs through the door excited every morning! The teachers are so warm and send thoughtful photo updates.',
  },
  {
    id: 2,
    parent: 'Elena Rodriguez',
    program: 'Play School Mom',
    quote:
      'The outdoor garden and sensory play stations helped my daughter build confidence and make her very first friends.',
  },
  {
    id: 3,
    parent: 'David Kim',
    program: 'Early Scholars Dad',
    quote:
      'Small class sizes and a caring team made the transition into early reading and math feel completely natural.',
  },
  {
    id: 4,
    parent: 'Priya & Rohan Mehta',
    program: 'Pre-K Parents',
    quote:
      'We love the nut-free snack policy and daily routine. Our daughter has blossomed socially since joining SunSprout.',
  },
  {
    id: 5,
    parent: 'Hannah & Lucas Brooks',
    program: 'Play School Parents',
    quote:
      'From the morning welcome circle to outdoor garden play, every detail feels safe, warm, and thoughtfully planned.',
  },
];

export const PARENT_FAQS = [
  {
    q: 'What are your teacher-to-child ratios?',
    a: 'We maintain small ratios: 1:5 in Play School, 1:6 in Pre-K, and 1:8 in Early Scholars so every child gets personal attention.',
  },
  {
    q: 'Are snacks and meals nut-free?',
    a: 'Yes! SunSprout Learning Garden is a 100% nut-free campus, and we accommodate dairy-free, gluten-free, and vegetarian dietary needs.',
  },
  {
    q: 'Does my child need to be potty-trained?',
    a: 'Potty training is not required for Play School (Ages 2–3). Our teachers gently partner with families when your child is ready.',
  },
  {
    q: 'How do you handle campus security and pickup?',
    a: 'All entrances use keypad check-in, classrooms are CCTV-monitored, and children are only released to verified guardians with photo ID.',
  },
];

export const CURRICULUM_PILLARS = [
  {
    id: 'literacy',
    title: 'Language & Early Literacy',
    desc: 'Phonics games, bilingual songs, and cozy story circles that spark a lifelong love of reading.',
    color: '#7c3aed',
    bg: '#ede9fe',
    icon: 'BookOpen',
  },
  {
    id: 'steam',
    title: 'Hands-On STEAM Discovery',
    desc: 'Building blocks, sensory science tables, counting puzzles, and curious nature experiments.',
    color: '#f97316',
    bg: '#ffedd5',
    icon: 'FlaskConical',
  },
  {
    id: 'social',
    title: 'Social-Emotional Growth',
    desc: 'Guided sharing, empathy, mindfulness breathing, and confident group communication.',
    color: '#f43f5e',
    bg: '#ffe4e6',
    icon: 'Heart',
  },
  {
    id: 'garden',
    title: 'Outdoor Garden & Arts',
    desc: 'Planting herbs, finger painting, music movement, and sunny lawn parachute play.',
    color: '#65a30d',
    bg: '#ecfccb',
    icon: 'Sprout',
  },
];

export const TEACHERS = [
  {
    id: 1,
    name: 'Ms. Clara Bennett',
    role: 'Center Director & Lead Educator',
    experience: '12 Years Exp. • M.Ed. Early Childhood',
    badge: 'CPR & First-Aid Certified',
    initials: 'CB',
    color: '#7c3aed',
  },
  {
    id: 2,
    name: 'Ms. Ananya Sharma',
    role: 'Pre-K & STEAM Specialist',
    experience: '8 Years Exp. • Montessori Certified',
    badge: 'Allergy & EpiPen Trained',
    initials: 'AS',
    color: '#f97316',
  },
  {
    id: 3,
    name: 'Mr. Mateo Rivera',
    role: 'Play School & Music Teacher',
    experience: '6 Years Exp. • B.A. Child Development',
    badge: 'CPR & First-Aid Certified',
    initials: 'MR',
    color: '#65a30d',
  },
];

export const WEEKLY_MENU = {
  Mon: {
    morning: 'Oatmeal Bites & Sliced Bananas',
    lunch: 'Veggie Pasta, Steamed Peas & Apple Slices',
    afternoon: 'Whole-Grain Crackers & Cheddar Cubes',
  },
  Tue: {
    morning: 'Yogurt Parfait & Blueberries',
    lunch: 'Mini Turkey/Bean Quesadillas & Corn',
    afternoon: 'Cucumber Sticks & Mild Hummus',
  },
  Wed: {
    morning: 'Warm Apple Cinnamon Muffins & Milk',
    lunch: 'Baked Rice Bowls with Tofu & Carrots',
    afternoon: 'Watermelon Wedges & Pretzel Crisps',
  },
  Thu: {
    morning: 'Scrambled Eggs & Whole-Wheat Toast',
    lunch: 'Homemade Tomato Soup & Grilled Cheese',
    afternoon: 'Pear Slices & SunButter Rice Cakes',
  },
  Fri: {
    morning: 'Berry Smoothie & Banana Bread',
    lunch: 'Veggie Pizza Flatbread & Fresh Salad',
    afternoon: 'Fresh Orange Slices & Graham Crackers',
  },
};

export const SAFETY_STANDARDS = [
  'Keypad-Secured Entry & Photo ID Pickup',
  '100% Nut-Free & Allergy-Aware Kitchen',
  'Background-Checked & CPR-Certified Staff',
  'Live Daily Photo & Meal Updates via Parent Hub',
];

export const SCHOOL_CALENDAR = [
  { date: '12 Apr, 2026', title: 'Spring Open House & Campus Tour', tag: 'Admissions' },
  { date: '05 May, 2026', title: 'Positive Parenting Workshop', tag: 'Parents' },
  { date: '20 May, 2026', title: 'Summer Camp 2026 Kickoff', tag: 'Camp' },
  { date: '14 Jun, 2026', title: 'Little Artists Garden Showcase', tag: 'Family Event' },
];

export const BLOG_POSTS = [
  {
    id: 'choose-preschool-kidstown',
    category: 'Parent Guide',
    readTime: '4 min read',
    date: '18 Mar, 2026',
    title: 'How to Choose the Best Preschool in Kidstown, CA: A 7-Point Checklist',
    excerpt:
      'From teacher-to-child ratios and nut-free kitchens to play-based STEAM curricula, here is what parents should look for on a preschool tour.',
    image: '/images/hero-kids.jpg',
    keyTakeaways: [
      'Look for small teacher-to-child ratios (1:5 to 1:6) for personal attention.',
      'Verify keypad entry, CCTV monitoring, and photo-ID pickup rules.',
      'Ask to observe a live morning circle or sensory play session.',
    ],
    sections: [
      {
        heading: '1. Observe Teacher Warmth & Classroom Ratios',
        body: 'Choosing your child’s first school is one of the biggest milestones for any family. During your campus tour, pay close attention to how teachers greet children at eye level, classroom warmth, and small teacher-to-student ratios (such as 1:5 in Play School or 1:6 in Pre-K).',
      },
      {
        heading: '2. Check Safety, Nutrition & Allergy Protocols',
        body: 'Ask about daily routines, outdoor garden play, and safety protocols like keypad entry and verified photo-ID pickup. Make sure the kitchen is 100% nut-free and ready to accommodate dairy-free, gluten-free, or vegetarian needs.',
      },
      {
        heading: '3. Experience a Morning Circle Firsthand',
        body: 'At SunSprout Learning Garden in Kidstown, CA, we encourage parents to book either an in-person visit or a live virtual tour so you can see joyful, play-based learning in action before enrolling.',
      },
    ],
    content: [
      'Choosing your child’s first school is one of the biggest milestones for any family. During your campus tour, pay close attention to how teachers greet children at eye level, classroom warmth, and small teacher-to-student ratios (such as 1:5 or 1:6).',
      'Ask about daily routines, outdoor garden play, and safety protocols like keypad entry and verified photo-ID pickup. At SunSprout Learning Garden in Kidstown, CA, we also encourage parents to sample a live morning circle so you can see joyful learning firsthand.',
    ],
  },
  {
    id: 'play-school-vs-pre-k',
    category: 'School Readiness',
    readTime: '3 min read',
    date: '25 Mar, 2026',
    title: 'Play School vs. Pre-K: Which Early Learning Program Fits Your Child?',
    excerpt:
      'Wondering whether your 2-to-4-year-old is ready for Play School or Pre-K? Compare social milestones, motor skills, and daily schedules.',
    image: '/images/card-playschool.jpg',
    keyTakeaways: [
      'Play School (Ages 2–3) focuses on gentle bonding, sensory play, and motor skills.',
      'Pre-K (Ages 3–5) introduces phonics, counting, STEAM, and group storytelling.',
      'Potty training is not required for Play School.',
    ],
    sections: [
      {
        heading: 'When Play School (Ages 2–3) Is the Right Fit',
        body: 'Play School focuses on gentle separation, sensory discovery, music, sharing, and fine-motor confidence—with zero pressure around potty training. Half-day and full-day options help toddlers ease into a happy routine.',
      },
      {
        heading: 'When Pre-K (Ages 3–5) Shines',
        body: 'Pre-K builds on that foundation with early phonics, counting games, hands-on STEAM experiments, and group storytelling so children enter Early Scholars and elementary school feeling confident and curious.',
      },
      {
        heading: 'Comparing Daily Schedules',
        body: 'Both programs balance structured circle time with outdoor garden play, healthy snacks, and cozy rest—tailored to your child’s attention span and energy level.',
      },
    ],
    content: [
      'Play School (Ages 2–3) focuses on gentle separation, sensory discovery, music, sharing, and fine-motor confidence—with zero pressure around potty training.',
      'Pre-K (Ages 3–5) builds on that foundation with early phonics, counting games, STEAM experiments, and group storytelling so children enter Early Scholars and elementary school feeling confident and curious.',
    ],
  },
  {
    id: 'outdoor-garden-play-benefits',
    category: 'Child Development',
    readTime: '4 min read',
    date: '02 Apr, 2026',
    title: 'Why Outdoor Garden Play & Sensory Learning Boost Early Brain Growth',
    excerpt:
      'Research shows hands-on gardening, wooden blocks, and outdoor parachute games strengthen focus, immunity, and emotional regulation.',
    image: '/images/news-summer-camp.jpg',
    keyTakeaways: [
      'Outdoor play builds balance, spatial awareness, and social teamwork.',
      'Gardening sparks curiosity in science, patience, and healthy eating.',
      'Sensory tables calm big emotions and strengthen fine-motor grip.',
    ],
    sections: [
      {
        heading: 'Movement Builds Focus & Confidence',
        body: 'Unstructured outdoor movement and nature exploration help young learners build balance, spatial awareness, and cooperative friendships—which directly improve classroom focus afterward.',
      },
      {
        heading: 'Learning Science in the Garden',
        body: 'In SunSprout’s sunny garden, children plant herbs, water seedlings, and observe butterflies—turning everyday curiosity into foundational science and vocabulary skills.',
      },
      {
        heading: 'Sensory Play for Emotional Regulation',
        body: 'Rotating sensory stations with wooden blocks, sand, water, and finger paint give toddlers safe, calming outlets to express creativity and practice sharing.',
      },
    ],
    content: [
      'Unstructured outdoor movement and nature exploration help young learners build balance, spatial awareness, and cooperative friendships.',
      'In SunSprout’s sunny garden, children plant herbs, observe butterflies, and rotate through sensory art tables—turning everyday curiosity into foundational science and vocabulary skills.',
    ],
  },
  {
    id: 'nut-free-preschool-snacks',
    category: 'Health & Safety',
    readTime: '3 min read',
    date: '10 Apr, 2026',
    title: 'Inside Our 100% Nut-Free Preschool Kitchen & Allergy-Safe Meal Plan',
    excerpt:
      'Learn how allergy-aware menus, fresh fruit, and whole-grain snacks keep toddlers energized and safe throughout the school day.',
    image: '/images/card-prek.jpg',
    keyTakeaways: [
      '100% nut-free campus with EpiPen & allergy-trained educators.',
      'Rotating Mon–Fri menu with fresh fruit, whole grains, and warm lunches.',
      'Full support for dairy-free, gluten-free, and vegetarian diets.',
    ],
    sections: [
      {
        heading: 'Zero-Stress Allergy Safety',
        body: 'Food allergies shouldn’t cause daily stress for parents. Every classroom and dining area at SunSprout Learning Garden is strictly 100% nut-free, with EpiPen-trained educators on site at all times.',
      },
      {
        heading: 'Fresh, Kid-Approved Weekly Menus',
        body: 'Our rotating weekly menu pairs kid-friendly favorites—like yogurt parfaits, veggie quesadillas, and oatmeal bites—with fresh seasonal fruit and whole grains.',
      },
      {
        heading: 'Accommodating Every Family’s Needs',
        body: 'Whether your child is dairy-free, gluten-free, or vegetarian, our kitchen prepares clearly labeled individual servings so every child eats safely together.',
      },
    ],
    content: [
      'Food allergies shouldn’t cause daily stress for parents. Every classroom and dining area at SunSprout Learning Garden is strictly 100% nut-free, with EpiPen-trained educators on site.',
      'Our rotating weekly menu pairs kid-friendly favorites—like yogurt parfaits, veggie quesadillas, and oatmeal bites—with dairy-free, gluten-free, and vegetarian options.',
    ],
  },
];

