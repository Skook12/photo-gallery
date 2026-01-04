# Gallery Plus

A modern, full-stack photo gallery application built with React and Fastify. Gallery Plus allows you to organize your photos into albums, search through your collection, and manage your image library with an intuitive interface.

## 🚀 Features

- **Photo Management**: Upload, view, edit, and delete photos
- **Album Organization**: Create and manage albums to group related photos
- **Photo-Album Relationships**: Assign photos to multiple albums
- **Search Functionality**: Search photos by title across your entire collection
- **Image Upload**: Upload images up to 50MB with automatic storage
- **Responsive Design**: Modern UI built with Tailwind CSS
- **Type-Safe**: Full TypeScript implementation for both frontend and backend
- **File-Based Database**: Simple JSON-based storage (no external database required)

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **React Router 7** - Client-side routing
- **TanStack Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Radix UI** - Accessible component primitives
- **Sonner** - Toast notifications
- **Axios** - HTTP client

### Backend
- **Fastify** - High-performance web framework
- **TypeScript** - Type safety
- **Zod** - Runtime validation
- **File System** - JSON-based database storage
- **Multipart** - File upload handling

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **pnpm** (package manager)

If you don't have pnpm installed, you can install it globally with:
```bash
npm install -g pnpm
```

## 🔧 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gallery-plus
```

2. Install dependencies:
```bash
pnpm install
```

## 🏃 Getting Started

The application consists of two parts: a backend server and a frontend development server. You'll need to run both simultaneously.

### Option 1: Development Mode (Recommended)

1. **Start the backend server** (in one terminal):
```bash
pnpm dev-server
```

This will:
- Watch for TypeScript changes in the server directory
- Automatically rebuild and restart the server
- Run the server on `http://localhost:5799` (default port)

2. **Start the frontend development server** (in another terminal):
```bash
pnpm dev
```

This will:
- Start the Vite development server
- Typically run on `http://localhost:5173` (Vite default)
- Enable hot module replacement for instant updates

3. **Configure the API URL** (if needed):
   - Create a `.env` file in the root directory
   - Add: `VITE_API_URL=http://localhost:5799`
   - If not set, the frontend will use the default Vite proxy or you may need to configure it in `vite.config.ts`

### Option 2: Production Build

1. **Build the server**:
```bash
pnpm build-server
```

2. **Run the server**:
```bash
pnpm run-server
```

3. **Build the frontend**:
```bash
pnpm build
```

4. **Preview the production build**:
```bash
pnpm preview
```

## 📁 Project Structure

```
gallery-plus/
├── server/                 # Backend server code
│   ├── albums/            # Album routes, services, and interfaces
│   ├── photos/            # Photo routes, services, and interfaces
│   ├── services/          # Core services (database, image)
│   ├── models.ts          # Data models
│   └── main.ts            # Server entry point
├── src/                   # Frontend source code
│   ├── components/        # Reusable UI components
│   ├── contexts/          # React contexts and hooks
│   │   ├── album/         # Album-related components and hooks
│   │   └── photos/        # Photo-related components and hooks
│   ├── helpers/           # Utility functions and API client
│   ├── pages/             # Page components
│   └── App.tsx            # Main app component
├── data/                  # Data storage directory
│   ├── db.json           # JSON database file
│   └── images/           # Uploaded image files
├── public/               # Static assets
└── package.json          # Dependencies and scripts
```

## 🔌 API Endpoints

### Photos
- `GET /photos` - Get all photos (supports `?albumId=<id>` and `?q=<search>` query params)
- `GET /photos/:id` - Get a specific photo
- `POST /photos` - Create a new photo (title only)
- `POST /photos/:id/image` - Upload image for a photo
- `PATCH /photos/:id` - Update photo title
- `DELETE /photos/:id` - Delete a photo
- `PUT /photos/:id/albums` - Manage photo-album relationships

### Albums
- `GET /albums` - Get all albums
- `GET /albums/:id` - Get a specific album
- `POST /albums` - Create a new album
- `DELETE /albums/:id` - Delete an album

### Health Check
- `GET /health` - Server health check endpoint

## 🎨 Available Scripts

- `pnpm dev` - Start frontend development server
- `pnpm dev-server` - Start backend server in watch mode
- `pnpm build` - Build both server and frontend for production
- `pnpm build-server` - Build only the server
- `pnpm run-server` - Run the built server
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## 📝 Environment Variables

### Frontend
- `VITE_API_URL` - Backend API URL (default: should match server port)

### Backend
- `PORT` - Server port (default: 5799)

## 🗄️ Database

The application uses a JSON file-based database located at `data/db.json`. The database structure includes:

- `photos`: Array of photo objects
- `albums`: Array of album objects
- `photosOnAlbums`: Array of relationships between photos and albums

The database is automatically created on first run if it doesn't exist.

## 📸 Image Storage

Uploaded images are stored in the `data/images/` directory and served statically at `/images/` endpoint. Images are stored with UUID filenames to prevent conflicts.

## 🧪 Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload in development mode
2. **Type Safety**: The project uses TypeScript throughout - take advantage of type checking
3. **API Testing**: A Postman collection is included (`Gallery+.postman_collection.json`) for API testing
4. **Component Library**: Check `src/pages/page-components.tsx` to see all available UI components

## 🐛 Troubleshooting

### Port Already in Use
If port 5799 is already in use, you can change it by setting the `PORT` environment variable:
```bash
PORT=3000 pnpm dev-server
```

### CORS Issues
CORS is configured to allow all origins in development. If you encounter CORS issues, check the server configuration in `server/main.ts`.

### Database Issues
If the database becomes corrupted, you can delete `data/db.json` and restart the server. It will create a fresh database automatically.

## 📄 License

This project is private and for portfolio purposes.

## 👤 Author

Rodrigo - Portfolio Project

---

**Note**: This is a portfolio project demonstrating full-stack development skills with modern web technologies.
