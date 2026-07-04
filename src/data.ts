import { MenuItem, Review, Offer, GalleryItem, Chef } from './types';

export const RESTAURANT_INFO = {
  name: 'The Warm Hearth',
  tagline: 'Delicious Food, Memorable Moments',
  story: 'Founded in 2012, The Warm Hearth was born out of a passion for authentic culinary traditions and a dream to create a space where families, friends, and food-lovers could gather. Our kitchen is powered by freshly harvested ingredients, a hand-built stone oven, and seasoned chefs who craft every dish with deep care. We believe food is more than sustenance—it is a language of warmth, celebration, and connection.',
  address: '452 Golden Hearth Way, Culinary District, CA 94102',
  phone: '+1 (555) 762-8321',
  whatsapp: '+15557628321', // International format for WhatsApp button
  email: 'reservations@warmhearthrestaurant.com',
  openingHours: [
    { days: 'Monday - Thursday', hours: '11:30 AM - 10:00 PM' },
    { days: 'Friday - Saturday', hours: '11:30 AM - 11:30 PM' },
    { days: 'Sunday', hours: '10:00 AM - 9:30 PM' },
    { days: 'Weekend Brunch', hours: '10:00 AM - 2:30 PM' }
  ],
  stats: [
    { value: 12, label: 'Years of Warmth', suffix: '+' },
    { value: 45, label: 'Gourmet Dishes', suffix: '' },
    { value: 15, label: 'Expert Chefs', suffix: '' },
    { value: 98, label: 'Happy Customers', suffix: 'k+' }
  ]
};

export const MENU_ITEMS: MenuItem[] = [
  // --- SIGNATURES & STARTERS ---
  {
    id: 'starter-1',
    name: 'Crispy Truffle Spring Rolls',
    description: 'Crispy wrappers filled with wild mushrooms, farm-fresh glass noodles, vegetables, infused with white truffle oil. Served with a tangy ginger-plum sauce.',
    price: 499,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian", "Chef's Special"]
  },
  {
    id: 'starter-2',
    name: 'Herbed Garlic Butter Bread',
    description: 'Freshly baked artisanal baguette slices smothered in garlic, roasted herbs, and rich Normandy butter, melted with aged mozzarella.',
    price: 299,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian"]
  },

  // --- SOUPS ---
  {
    id: 'soup-1',
    name: 'Roasted Tomato & Basil Bisque',
    description: 'Slow-roasted vine-ripened tomatoes simmered with sweet basil, rich double cream, topped with homemade sourdough croutons and a drizzle of pesto.',
    price: 349,
    category: 'Soups',
    image: 'https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian", "Gluten-Free"]
  },
  {
    id: 'soup-2',
    name: 'Creamy Forest Mushroom Soup',
    description: 'A rich blend of wild porcini, cremini, and button mushrooms simmered with white wine, fresh herbs, and a touch of velvety cream.',
    price: 379,
    category: 'Soups',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian"]
  },

  // --- MAIN COURSE ---
  {
    id: 'main-1',
    name: 'Pan-Seared Citrus Salmon',
    description: 'Fresh Atlantic salmon fillet pan-seared to perfection, glazed with a blood orange and honey sauce. Served over wild herb rice and steamed asparagus.',
    price: 1299,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600',
    tags: ["Gluten-Free", "Chef's Special"]
  },
  {
    id: 'main-2',
    name: 'Paneer Tikka Sizzler',
    description: 'Cubes of fresh cottage cheese marinated in spiced yogurt and hand-ground spices, grilled with bell peppers and onions. Served on a sizzling platter with mint chutney.',
    price: 749,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600',
    isSignature: true,
    tags: ["Vegetarian", "Spicy", "Chef's Special"]
  },
  {
    id: 'main-3',
    name: 'Saffron Wild Mushroom Risotto',
    description: 'Creamy Arborio rice slow-cooked in rich vegetable broth with saffron, a medley of sautéed wild mushrooms, and finished with aged Parmigiano-Reggiano.',
    price: 699,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian", "Gluten-Free"]
  },

  // --- PIZZA ---
  {
    id: 'pizza-1',
    name: 'Classic Margherita Pizza',
    description: 'Authentic stone-baked thin crust topped with our slow-cooked Roma tomato sauce, fresh buffalo mozzarella slices, sweet basil leaves, and a splash of extra virgin olive oil.',
    price: 549,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&q=80&w=600',
    isSignature: true,
    tags: ["Vegetarian"]
  },
  {
    id: 'pizza-2',
    name: 'Truffle & Mushroom Garden Pizza',
    description: 'Thin crust loaded with caramelized onions, roasted garlic, sautéed shiitake & cremini mushrooms, fresh rosemary, mozzarella, and dynamic white truffle oil drizzle.',
    price: 649,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian"]
  },

  // --- PASTA ---
  {
    id: 'pasta-1',
    name: 'Silky Fettuccine Alfredo',
    description: 'Fettuccine pasta tossed in our signature rich and velvety cream sauce made from pure butter, fresh garlic, and plenty of freshly grated aged Parmesan cheese.',
    price: 599,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=600',
    isSignature: true,
    tags: ["Vegetarian"]
  },
  {
    id: 'pasta-2',
    name: 'Spicy Tomato Arrabbiata',
    description: 'Penne pasta tossed in a robust, fiery tomato sauce infused with fresh red chilies, crushed garlic, parsley, and finished with shaved pecorino cheese.',
    price: 529,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian", "Spicy"]
  },

  // --- BURGERS ---
  {
    id: 'burger-1',
    name: 'The Ultimate Garden Veg Burger',
    description: 'A savory homemade patty crafted from quinoa, sweet potatoes, and black beans, layered with fresh avocado mash, butter lettuce, ripe tomato, and smoky aioli on a toasted brioche bun.',
    price: 449,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&q=80&w=600',
    isSignature: true,
    tags: ["Vegetarian"]
  },
  {
    id: 'burger-2',
    name: 'Hearth Classic Cheese Burger',
    description: 'A flame-grilled premium Angus beef-style patty (or plant-based Beyond meat, choose option) topped with melted sharp cheddar, pickles, crisp red onion, and house special sauce.',
    price: 499,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600'
  },

  // --- DESSERTS ---
  {
    id: 'dessert-1',
    name: 'Decadent Chocolate Fudge Brownie',
    description: 'A rich, dense warm chocolate brownie packed with dark chocolate chunks. Served with a generous scoop of premium Madagascar vanilla bean ice cream and warm hot fudge drizzle.',
    price: 349,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    isSignature: true,
    tags: ["Vegetarian"]
  },
  {
    id: 'dessert-2',
    name: 'Espresso Craft Tiramisu',
    description: 'Layers of delicate ladyfingers soaked in dark roasted espresso and coffee liqueur, filled with a velvety whipped mascarpone cream and dusted with premium cocoa.',
    price: 389,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian"]
  },
  {
    id: 'dessert-3',
    name: 'New York Citrus Cheesecake',
    description: 'Classic creamy baked New York style cheesecake with a sweet graham cracker crust, topped with an elegant, fresh lemon and wild strawberry glaze.',
    price: 399,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian"]
  },

  // --- SALADS ---
  {
    id: 'salad-1',
    name: 'Gourmet Orchard Fig & Goat Cheese Salad',
    description: 'A bed of organic mixed baby greens tossed with sweet fresh figs, creamy local goat cheese, candied walnuts, and a house-made raspberry balsamic vinaigrette dressing.',
    price: 399,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian", "Gluten-Free"]
  },
  {
    id: 'salad-2',
    name: 'Rustic Mediterranean Quinoa Salad',
    description: 'Crisp English cucumbers, vine-ripened cherry tomatoes, Kalamata olives, sliced red onion, and crumbled feta cheese over fluffy herbed tri-color quinoa, drizzled with lemon-herb emulsion.',
    price: 379,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian", "Gluten-Free"]
  },

  // --- DRINKS ---
  {
    id: 'bev-1',
    name: 'Wild Berry Mint Mojito',
    description: 'A refreshing muddle of fresh mint leaves, wild strawberries, blackberries, lime juice, pure cane sugar, topped with sparkling water and crushed ice.',
    price: 249,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian", "Gluten-Free"]
  },
  {
    id: 'bev-2',
    name: 'Iced Vanilla Bean Latte',
    description: 'Chilled premium espresso combined with organic whole milk (or oat milk), sweetened with house-infused Madagascar vanilla bean syrup and served over crystal ice.',
    price: 229,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=600',
    tags: ["Vegetarian", "Gluten-Free"]
  }
];

export const SPECIAL_OFFERS: Offer[] = [
  {
    id: 'offer-1',
    title: 'Buy 1 Get 1 Margherita Pizza',
    description: 'Order our signature wood-fired Margherita Pizza on Tuesdays & Thursdays, and receive a second one absolutely free! Applicable for dine-in & takeaway.',
    code: 'BOGOPIZZA',
    validity: 'Every Tue & Thu | 4 PM - 8 PM',
    badge: 'Limited Time BOGO',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'offer-2',
    title: 'Grand Weekend Family Buffet',
    description: 'Enjoy an unlimited, lavish spread of over 30 gourmet items including our signature appetizers, mains, and desserts. Includes complementary welcome coolers.',
    code: 'HEARTHFAMILY',
    validity: 'Sat & Sun | 11:30 AM - 4:00 PM',
    badge: 'Best Value Deal',
    image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'offer-3',
    title: 'Weekday Business Lunch Combo',
    description: 'Choose any Starter, main course (Pasta, Burger, or Pizza), and a Beverage at an exclusive discounted price. The perfect midday gourmet fuel.',
    code: 'POWERLUNCH',
    validity: 'Mon - Fri | 12:00 PM - 3:00 PM',
    badge: 'Weekday Exclusive',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600'
  }
];

export const CHEFS: Chef[] = [
  {
    id: 'chef-1',
    name: 'Chef Marco Valgoni',
    role: 'Executive Chef / Co-Founder',
    bio: 'With over 18 years of culinary adventures in Michelin-starred establishments across Rome and San Francisco, Chef Marco specializes in wood-fired perfection and slow-cooked masterstrokes.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400',
    specialties: ['Artisanal Wood-Fired Pizza', 'Saffron Risotto', 'Slow-Braised Proteins']
  },
  {
    id: 'chef-2',
    name: 'Chef Isabella Reyes',
    role: 'Master Pastry Chef',
    bio: 'Isabella trained at the legendary Le Cordon Bleu in Paris. She brings absolute precision, delicate touch, and seasonal fruit highlights to our dessert, bread, and brunch programs.',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400',
    specialties: ['Craft Tiramisu', 'Signature Lemon Cheesecake', 'Warm Sourdough Baking']
  },
  {
    id: 'chef-3',
    name: 'Chef Anand Sharma',
    role: 'Sous Chef / Sizzle Master',
    bio: 'Anand is a master of flavor complexity, bringing spices and herb pairings to life. His curated Paneer Tikka sizzlers and homemade rich sauces define our flavor signatures.',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=400',
    specialties: ['Gourmet Indian Sizzlers', 'Herb-Infused Reductions', 'Crispy Truffle Spring Rolls']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Sophia Montgomery',
    location: 'San Francisco, CA',
    rating: 5,
    comment: 'The Warm Hearth is an absolute dream! The Paneer Tikka Sizzler is easily the best I have ever had—perfectly smoky and marinated to absolute perfection. The ambience is incredibly warm and cozy, and the service was flawless. We will be regular visitors!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    date: 'June 28, 2026'
  },
  {
    id: 'rev-2',
    name: 'David K. Jenkins',
    location: 'Oakland, CA',
    rating: 5,
    comment: 'The wood-fired Margherita Pizza was phenomenal, with that authentic charred taste you only get from a proper stone oven. Don’t miss out on the Chocolate Fudge Brownie—it was decadent, warm, and paired beautifully with the vanilla bean ice cream. 10/10 recommendation!',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    date: 'June 15, 2026'
  },
  {
    id: 'rev-3',
    name: 'Evelyn Rodriguez',
    location: 'Berkeley, CA',
    rating: 5,
    comment: 'Such a family-friendly atmosphere! The chefs actually came out to greet us and ensure our kids enjoyed the meal. Every detail, from the fresh herbs to the custom layout of the dining space, radiates pure craft. A true local gem!',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    date: 'May 30, 2026'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    url: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&q=80&w=600',
    caption: 'Wood-fired Margherita Pizza fresh out of the hand-built stone oven.',
    category: 'food'
  },
  {
    id: 'gal-2',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
    caption: 'Our elegant interior dining hall bathed in warm evening light.',
    category: 'interior'
  },
  {
    id: 'gal-3',
    url: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=600',
    caption: 'The outdoor seating patio, framed by greenery and bistro lights.',
    category: 'outdoor'
  },
  {
    id: 'gal-4',
    url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600',
    caption: 'Chef Marco coordinating a busy dinner service with absolute poise.',
    category: 'kitchen'
  },
  {
    id: 'gal-5',
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600',
    caption: 'Gatherings, laughters, and beautiful memories in action.',
    category: 'customers'
  },
  {
    id: 'gal-6',
    url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600',
    caption: 'Paneer Tikka Sizzler with charred onions and fresh mint spray.',
    category: 'food'
  }
];
