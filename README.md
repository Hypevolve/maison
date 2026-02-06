# Maison de MS — L'Excellence de la Beauté

Maison de MS is a premium skincare brand based in Banja Luka, combining avant-garde science with nature's finest gifts. This repository contains the official web platform for Maison de MS, featuring a cinematic User Experience, spatial interface design, and deep integration with modern web technologies.

## 🏛️ Brand Essence
- **Vision**: Redefining luxury beauty through alchemy and resilience.
- **Craft**: 24-karat colloidal gold, Alpine botanicals, and cellular regeneration.
- **Ethos**: "True beauty begins the moment you stop apologizing for who you are."

## 🎨 Design System (Liquid Gold)
The interface follows a "Liquid Gold" and "Atmospheric Dark" aesthetic using a curated palette of design tokens:

| Token | HEX | Description |
| :--- | :--- | :--- |
| `maison-dark` | `#0F0A08` | Primary midnight background |
| `maison-gold` | `#E6C68B` | Signature metallic gold |
| `maison-cream` | `#F7F2EA` | Soft bone/silk typography |
| `maison-amber` | `#D48C45` | Warm lighting & accents |

## 🛠️ Technology Stack
- **Framework**: Next.js (App Router & React 19)
- **Styling**: Tailwind CSS v4
- **Motion**: Framer Motion
- **Database/Auth**: Supabase
- **Testing**: Playwright

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)

### Step-by-Step Installation
1.  **Clone the Repository**
    ```bash
    git clone https://github.com/Hypevolve/maison.git
    cd maison
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment**
    Create a `.env.local` file and add your credentials:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

## 🏗️ Deployment
Optimized for deployment on **Vercel** or any modern edge hosting provider.
```bash
npm run build
```

---
© 2026 Maison de MS. All Rights Reserved.
