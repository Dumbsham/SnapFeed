# 📸 Snapfeed

A full-stack demo app for creating and browsing image posts. Upload a photo with a caption and it instantly appears in the feed — images are stored on [ImageKit](https://imagekit.io) and post data in MongoDB.

![Tech Stack](https://img.shields.io/badge/stack-React%20%2B%20Express%20%2B%20MongoDB-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

- **Upload images** via a clean React form (multipart/form-data)
- **ImageKit integration** — images are uploaded server-side and served via ImageKit's CDN
- **Persistent feed** — posts (image URL + caption) are saved in MongoDB and listed in real time
- **Minimal & hackable** — no auth, no bloat; easy to extend

---

## 🗂 Project Structure

```
├── Backend/
│   ├── server.js                    # Entry point (Express on port 3000)
│   └── src/
│       ├── app.js                   # App setup & routes
│       ├── models/post.model.js     # Mongoose Post schema
│       └── services/storage.service.js  # ImageKit upload logic
│
└── Frontend/
    └── src/
        ├── App.jsx                  # Router setup
        └── pages/
            ├── CreatePost.jsx       # Upload form
            └── Feed.jsx             # Post listing
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- A [MongoDB](https://www.mongodb.com/atlas) database (Atlas free tier works great)
- An [ImageKit](https://imagekit.io) account (free tier available)

---

### Backend

1. **Navigate to the backend directory and install dependencies:**

   ```bash
   cd Backend
   npm install
   ```

2. **Create a `.env` file** in `Backend/`:

   ```env
   MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/mydb
   IMAGEKIT_PRIVATE_KEY=private_xxxxxxxxxxxxxxx
   ```

   > ⚠️ Never commit your `.env` file. Add it to `.gitignore`.

3. **Start the server:**

   ```bash
   node server.js
   # or with live reload:
   npx nodemon server.js
   ```

   The API will be running at `http://localhost:3000`.

---

### Frontend

1. **Navigate to the frontend directory and install dependencies:**

   ```bash
   cd Frontend
   npm install
   ```

2. **Start the dev server:**

   ```bash
   npm run dev
   ```

   The app will be running at `http://localhost:5173` (default Vite port).

> The frontend expects the backend at `http://localhost:3000`. Update the base URL in `CreatePost.jsx` and `Feed.jsx` if your backend runs elsewhere.

---

## 🔌 API Reference

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/create-post` | `multipart/form-data` — `image` (file), `caption` (string) | Upload an image and create a post |
| `GET` | `/posts` | — | Fetch all posts |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, react-router-dom, Axios |
| Backend | Node.js, Express, Multer |
| Database | MongoDB, Mongoose |
| Image Storage | ImageKit SDK |

---

## ⚙️ How Image Upload Works

1. The client submits a form with an image file and caption.
2. Multer (memory storage) receives the file buffer on the server.
3. The server converts the buffer to Base64 and uploads it to ImageKit via the SDK.
4. ImageKit returns a hosted URL, which is saved alongside the caption in MongoDB.
5. The feed fetches posts from MongoDB and renders images directly from ImageKit's CDN.

---

## 🔮 Potential Improvements

- **Authentication** — user accounts and per-user post ownership
- **File validation** — enforce file type and size limits before upload
- **Delete support** — store ImageKit file IDs in MongoDB to enable deletion
- **CORS & env config** — environment-specific settings for production deployments
- **Pagination** — infinite scroll or page-based feed for large datasets

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).