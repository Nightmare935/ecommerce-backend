# E-commerce Backend (Express + MongoDB + JWT)

## Quick start (local)
1. `npm install`
2. Copy `.env.example` to `.env` and set values (create a free MongoDB Atlas cluster).
3. (Optional) Seed initial items: `npm run seed`
4. Run dev: `npm run dev`

## API Base
`http://localhost:5000`

### Auth
- `POST /api/auth/signup` { name, email, password } -> { token, user }
- `POST /api/auth/login` { email, password } -> { token, user }

### Items
- `GET /api/items? q=&category=&minPrice=&maxPrice=&sort=price:asc`
- `GET /api/items/:id`
- `POST /api/items` (Bearer token) create
- `PUT /api/items/:id` (Bearer token) update
- `DELETE /api/items/:id` (Bearer token) delete

### Cart (Bearer token required)
- `GET /api/cart` -> user's cart
- `POST /api/cart/add` { itemId, qty }
- `POST /api/cart/remove` { itemId, qty }

## Deploy (free)
- **Backend**: Render
  - New Web Service -> Pick your repo
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Environment:
    - `MONGO_URI` from MongoDB Atlas
    - `DB_NAME` (optional)
    - `JWT_SECRET` any long random string
    - `CLIENT_ORIGIN` your frontend URL (e.g., `https://your-site.netlify.app`)
