# 🌱 GrowLocal — Grow Fresh, Live Better, Buy Local!

Welcome to **GrowLocal**, a modern, cartoon-styled, neo-brutalist web application prototype built for teenagers and young adults. The site inspires home farming, guides users on starting their own window/balcony gardens, and showcases seasonal local produce.

---

## 🎨 Visual Identity & Design System

GrowLocal features a playful, cartoon-themed, neo-brutalist visual style designed to appeal to younger audiences. Key aspects of the design system include:

- **Playful Cartoon Palette**: A curated mix of cream (`#FBF3E1`), earthy brown (`#4A3826`), natural moss green (`#4B7A4E`), vibrant terracotta (`#E2724A`), and sun yellow (`#F2B33D`).
- **Neo-Brutalist Card Borders**: Thick borders, explicit offsets, and high-contrast shadows (`box-shadow: 0 6px 0 rgba(0,0,0,0.18)`).
- **Smooth Micro-Animations**: Interactivity-rich states, bouncy sprouts, wiggling elements on hover, and float transitions.
- **Typography**: Display elements styled in _Fredoka_ and body text in _Quicksand_ for a cozy, friendly reading experience.

---

## 📂 Project Structure

The project is fully modularized and contains the following files:

```bash
d:\Vscode\Mid-term\
│
├── index.html          # Homepage with Hero, overworld Map tiles, and digital garden overview
├── grow.html           # 5-step grow timeline guide with custom pro-tips and composting tips
├── produce.html        # Browsable Local Produce grid with Herb, Veggie, Fruit, and Grain filters
├── community.html      # Community stories, testimonial carousel, and DIY starter kits
├── quiz.html           # Interactive 5-question Plant Matcher quiz with success confetti celebration
├── about.html          # Our roots story, mission statements, and details on Sprout the mascot
├── contact.html        # Interactive contact form with JS validation and success notification
├── login.html          # Dual tab Login and Register forms with validation logic
├── cart.html           # Interactive Shopping Basket listing quantities, prices, and subtotals
├── checkout.html       # Shipping form validation and promo code (TOMATO15 for 15% off) inputs
├── payment.html        # Simulated Bakong KHQR checkout page with transaction confirmations
│
├── css/
│   └── farm-theme.css  # Shared global CSS properties, colors, animations, and typography tokens
│
└── js/
    ├── cart.js         # localStorage-backed cart utilities and global navbar badge updates
    └── main.js         # Global navigation helpers, counters, reveal settings, and mascot triggers
```

---

## 🚀 Key Features

1. **The Farm Map**: Navigation overworld styled like a cozy farming simulator game.
2. **Interactive Carousel**: Swipe/slide local produce cards with random emoji notifications when items are selected.
3. **Plant Matcher Quiz**: Walks users through 5 light-hearted questions and recommends green onions, basil, morning glory, or chilis depending on sun/watering factors.
4. **My Digital Garden Flow**: A gamified unboxing and watering progress checklist that rewards users with a 15% discount code (`TOMATO15`) when their digital plant twin hits full growth.
5. **Full E-commerce Checkout Loop**: Add items to your basket, edit quantities, apply promo codes, submit shipping data, and complete payment via mock Bakong KHQR scan simulation.
6. **Mock Validation Engine**: Fully custom input error prompts and automated checkout summary receipts saved to local storage.

---

## 🛠️ Tech Stack & Requirements

- **Front-end**: Pure HTML5 (semantic layout structure) and JavaScript (ES6+).
- **Styling**: Tailored Tailwind CSS classes loaded via CDN, extended by a custom stylesheet.
- **Components**: Styled transitions and animations inside `farm-theme.css`.
- **Frameworks**: Bootstrap 5 icons and javascript bundles loaded via CDN where applicable.

---

## 📖 How to Run the Project

1. Since the application is built as a static client-side application, you can launch it by opening **`index.html`** in any web browser.
2. For testing the shopping cart features across pages, make sure that **cookies** or **localStorage** are enabled in your browser settings so your basket doesn't clear between page transitions.
3. To test the promo code flow, enter **`TOMATO15`** on the Checkout page to unlock a 15% discount.
4. To reset the digital garden challenge, click "Start a new plant" at the final step of the garden loop.
