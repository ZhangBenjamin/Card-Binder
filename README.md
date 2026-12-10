# TCG Interactive Binder

A local-first web application for organizing, tracking, and browsing a trading card collection in a 3×3 binder layout. Built with React, Vite, Dexie.js, and the TCGdex API. More cards will be added. 

## Features

- **3×3 Binder Layout:** Realistic 9-pocket binder pages with slot-level placement (`0–8`) so custom spreads and empty pockets stay exactly where you put them.
- **Instant Card Search:** Search cards by name and fetch high-resolution card art, set metadata, and market pricing via the [TCGdex API](https://tcgdex.dev/) (no API key required).
- **Offline-First Persistence:** Stores owned cards, wishlist items, condition notes, and page/slot positions locally in the browser using IndexedDB via [Dexie.js](https://dexie.org/).
- **Collection Management:** Track card status (`Owned` vs. `Wishlist`), card variants, and estimated collection value.

## Tech Stack

- **Frontend:** React, Vite, CSS
- **Local Database:** Dexie.js (IndexedDB wrapper)
- **Card Data & Pricing:** TCGdex REST API
- **Linting:** Oxlint

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/your-username/pokemon-binder.git](https://github.com/your-username/pokemon-binder.git)
   cd pokemon-binder