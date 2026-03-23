# The Grand Heritage Hotel

> "A timeless icon where history whispers in the halls and luxury knows no bounds."

The Grand Heritage is a luxury hotel website application built with Next.js, showcasing a premium user interface for browsing suites, dining experiences, and wellness amenities. It features a sophisticated design language blending modern aesthetics with classic elegance.

## 📸 Screenshots

<div align="center">
  <img width="1555" height="837" alt="Capture d&#39;écran 2026-03-24 000907" src="https://github.com/user-attachments/assets/378a8015-45fc-4116-8930-7bb073698823" />
<br>
  <br>
 
  <p><em>Home Page - Hero Section</em></p>
<br>
  <br>
  <img width="1568" height="892" alt="Capture d&#39;écran 2026-03-24 001152" src="https://github.com/user-attachments/assets/e4ca3b36-58da-488b-9820-d177dc4c7f14" />
<br>
  <br>
  <img width="1694" height="892" alt="Capture d&#39;écran 2026-03-24 000931" src="https://github.com/user-attachments/assets/3172a827-ac12-4438-b6c4-a9ab81366501" />
<br>
  <br>
  <p>Accommodations - Luxury Suites</p>
  <br>
  <br>
<img width="1586" height="821" alt="Capture d&#39;écran 2026-03-24 000954" src="https://github.com/user-attachments/assets/ea6a8750-dbb9-4dc1-89e3-50318aa3b058" />
 <br>
  <br>
 <p>Wellness - Serenity Spa</em></p>
<br>
  <br>
  <img width="1290" height="881" alt="Capture d&#39;écran 2026-03-24 001005" src="https://github.com/user-attachments/assets/8a829cc3-fb3d-41ef-acb9-2a9761eb0a0a" />
  <img width="1359" height="833" alt="Capture d&#39;écran 2026-03-24 001012" src="https://github.com/user-attachments/assets/c4b4b40c-300c-4cfe-8202-77e906a0ca83" />

<br>
  <br>
<p>Check In/Out page</em></p>
</div>
## ✨ Features

- **Immersive Hero Sections**: Full-screen visuals with animated typography and smooth transitions.
- **Interactive Room Browsing**: Filterable grid of luxury suites with detailed modal views including 360° tour placeholders.
- **Seamless Booking Flow**: A multi-step checkout process with guest information, payment simulation, and booking confirmation.
- **Dining & Wellness**: Dedicated pages for culinary experiences and spa treatments.
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/) (formerly Framer Motion)
- **Icons**: [Material Symbols](https://fonts.google.com/icons)
- **Fonts**: Inter (Sans), Gemunu Libre (Display), Cormorant Garamond (Serif)
- **Language**: TypeScript

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/BilalLakhder/luxury-hotel-app.git
    cd luxury-hotel-app
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open your browser**
    Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 📂 Project Structure

```
├── app/                  # Next.js App Router pages
│   ├── about/            # About page
│   ├── booking-confirmation/ # Confirmation page
│   ├── checkout/         # Checkout flow
│   ├── dining/           # Dining & Wellness page
│   ├── rooms/            # Suites & Accommodations
│   ├── globals.css       # Global styles & Tailwind config
│   ├── layout.tsx        # Root layout & Font configuration
│   └── page.tsx          # Home page
├── components/           # Reusable UI components
│   ├── dining/           # Dining-specific components
│   ├── home/             # Home page sections (Hero, History, Team)
│   ├── rooms/            # Room grid & detail modals
│   └── ui/               # Shared UI (Navbar, Footer)
└── public/               # Static assets
```

## 🎨 Design System

The application uses a custom color palette defined in Tailwind:

- **Primary Gold**: `#d4af35` (Luxury accent)
- **Background Dark**: `#0a1d37` (Deep Navy/Black)
- **Surface**: `#162a4a` (Lighter Navy for cards)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
