# 🍲 RecipeFinder

A clean, responsive recipe discovery web application built with **React**, **Vite**, **React Router**, and **Axios**. Browse recipes fetched from the [DummyJSON Recipes API](https://dummyjson.com/recipes), search by keyword, filter by category, and view step-by-step cooking instructions—with built-in offline fallback support.

---

## ✨ Features

- **Live Recipe Search**: Filter recipes in real time by name, cuisine, tags, or meal type.
- **Category Filters**: Quickly narrow down results by `All`, `Breakfast`, `Lunch`, `Dinner`, `Dessert`, and `Vegetarian`.
- **Recipe Detail Pages**: Dedicated `/recipe/:id` view featuring recipe imagery, cuisine, difficulty, rating, total prep + cook time, servings, ingredients list, and step-by-step instructions.
- **Automatic Offline Fallback**: Fetches up to 50 recipes from DummyJSON via Axios (5s timeout) and seamlessly falls back to 6 bundled sample recipes (`src/data/recipes.js`) when offline or if the API is unavailable.
- **Client-Side Routing**: Smooth navigation with React Router v6, including a custom 404 Not Found page (`*`).
- **Responsive Design**: Editorial typography (`Playfair Display` & `DM Sans`) and a mobile-friendly grid layout.

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| [React](https://react.dev/) | `^18.3.1` | UI library |
| [Vite](https://vite.dev/) | `^6.0.5` | Development server & bundler |
| [React Router DOM](https://reactrouter.com/) | `^6.28.1` | Client-side routing |
| [Axios](https://axios-http.com/) | `^1.7.9` | HTTP client for DummyJSON API |
| CSS3 | — | Custom responsive styling |

---

## 📁 Project Structure

```text
RecipeFinder_Dummy_Project/
├── index.html                  # HTML entry point
├── package.json                # Dependencies and npm scripts
├── vite.config.js              # Vite + React plugin configuration
└── src/
    ├── main.jsx                # Application bootstrap & BrowserRouter
    ├── App.jsx                 # Route definitions & layout shell
    ├── styles.css              # Global and responsive styles
    ├── api/
    │   └── recipes.js          # Axios API calls with local fallback
    ├── data/
    │   └── recipes.js          # 6 bundled sample recipes for offline mode
    ├── components/
    │   ├── Navbar.jsx          # Header navigation bar
    │   └── RecipeCard.jsx      # Recipe preview card component
    └── pages/
        ├── Home.jsx            # Hero search, filters, catalogue & about section
        ├── RecipeDetail.jsx    # Full recipe view (ingredients & instructions)
        └── NotFound.jsx        # Fallback 404 page
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- `npm` (bundled with Node.js)

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/AShrii13/Recipe-Finder.git
   cd Recipe-Finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. Open the local URL shown in your terminal (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Serves the production build locally for preview |

---

## 🔌 API & Offline Fallback

The data layer in `src/api/recipes.js` connects to the public DummyJSON Recipes API without requiring an API key:

- `getRecipes()` requests `GET https://dummyjson.com/recipes?limit=50` (5-second timeout).
- `getRecipe(id)` requests `GET https://dummyjson.com/recipes/:id` (5-second timeout).

If the API is unreachable or times out, the app automatically falls back to the 6 sample recipes in `src/data/recipes.js` (*Classic Margherita Pizza*, *Vegetable Fried Rice*, *Fluffy Pancakes*, *Fresh Greek Salad*, *Chocolate Mug Cake*, and *Creamy Tomato Pasta*).

---

## 🎓 Academic Note & Attribution

This is a **dummy/reference implementation** prepared from the RecipeFinder academic project report's described features and selected source excerpts. It is not represented as the original private project source code, and implements the core browse, search, filter, and detail flow using sample fallback data alongside DummyJSON.

- **Project**: RecipeFinder
- **Student**: Sunita Yadav
- **Roll No.**: 2511755060115
- **Institution**: City College of Management, Lucknow
