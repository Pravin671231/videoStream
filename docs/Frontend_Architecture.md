# Frontend Architecture — MERN Video Streaming Website

## 1. Frontend Overview

The frontend is a Single Page Application (SPA) built using React, Vite, and JavaScript.

The application has one main page. Users can watch a selected video, browse recommended videos, and upload a new video through a modal.

### Technology Stack

- React
- Vite
- JavaScript (JSX)
- Tailwind CSS
- Redux Toolkit
- React Redux
- React Icons

## 2. Folder Structure

```text
client/
├── public/
├── src/
│   ├── app/
│   │   └── store.js
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── VideoPlayer.jsx
│   │   ├── VideoDetails.jsx
│   │   ├── VideoCard.jsx
│   │   ├── VideoGrid.jsx
│   │   └── UploadModal.jsx
│   │
│   ├── features/
│   │   └── videos/
│   │       └── videoSlice.js
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
└── vite.config.js
```

## 3. Component Responsibilities

### App.jsx
- Main application component.
- Displays Navbar.
- Displays VideoPlayer.
- Displays VideoDetails.
- Displays VideoGrid.
- Controls whether UploadModal is visible.

### Navbar.jsx
- Displays application logo.
- Displays Upload button.
- Opens UploadModal when the button is clicked.

### VideoPlayer.jsx
- Displays the selected video.
- Uses the HTML `<video>` element.
- Supports native video controls.
- Uses the backend streaming URL as its source.

### VideoDetails.jsx
- Displays selected video title.
- Displays selected video description.

### VideoCard.jsx
- Displays an individual video thumbnail.
- Displays video title.
- Allows users to select a video.

### VideoGrid.jsx
- Displays recommended videos.
- Uses VideoCard.
- Uses a responsive two-column grid on suitable screen sizes.
- Updates the selected video when a card is clicked.

### UploadModal.jsx
- Displays the upload form.
- Accepts video title and video file.
- Sends video data using FormData.
- Displays upload progress/loading and error states.
- Closes after successful upload.
- Refreshes the video list after upload.

## 4. Redux Architecture

### store.js

Creates and configures the Redux store.

### videoSlice.js

Manages the video-related application state.

```js
{
  videos: [],
  selectedVideo: null,
  loading: false,
  uploading: false,
  error: null
}
```

Responsibilities:
- Store the video list.
- Store the selected video.
- Manage loading state.
- Manage upload state.
- Manage error state.
- Update selected video.

## 5. API Service

### services/api.js

Centralizes frontend API communication.

Expected API operations:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/videos` | Fetch all videos |
| GET | `/api/videos/:id` | Fetch video details |
| POST | `/api/videos/upload` | Upload a video |
| GET | `/api/videos/:id/stream` | Stream video content |

The frontend API base URL is configured through the Vite environment variable:

```env
VITE_API_URL=http://localhost:5000
```

## 6. Main Application Flow

### Initial page load

1. User opens the application.
2. App.jsx renders the main layout.
3. Redux fetches the available videos.
4. VideoGrid displays recommended videos.
5. The selected video is displayed in VideoPlayer.

### Video selection

1. User clicks a VideoCard.
2. The selected video is updated in Redux.
3. VideoPlayer receives the selected video.
4. The player loads its streaming URL.
5. VideoDetails displays the selected video's information.

### Video upload

1. User clicks the Upload button.
2. Navbar opens UploadModal.
3. User enters a video title.
4. User selects a video file.
5. Frontend creates FormData.
6. Frontend sends a POST request to `/api/videos/upload`.
7. Backend processes the upload and stores the file in GridFS.
8. Backend saves video metadata in MongoDB.
9. Frontend refreshes the video list.
10. UploadModal closes after success.

## 7. Single-Page Layout

```text
App
│
├── Navbar
│   └── Upload Button
│
├── Main
│   ├── VideoPlayer
│   ├── VideoDetails
│   └── VideoGrid
│       ├── VideoCard
│       ├── VideoCard
│       └── VideoCard
│
└── UploadModal
```

## 8. Important Architecture Rules

1. The application uses one main page.
2. Do not create separate Home, Upload, or Watch pages.
3. Do not use route navigation to select videos.
4. Redux manages the selected video.
5. Upload form must appear inside a modal.
6. Video files are stored in MongoDB GridFS, not frontend or backend local storage.
7. VideoPlayer uses the backend streaming endpoint.
8. Keep components reusable and responsibilities separated.

## 9. Frontend Completion Criteria

- [ ] React application initialized.
- [ ] Tailwind CSS configured.
- [ ] Redux store configured.
- [ ] Main single-page layout completed.
- [ ] Navbar completed.
- [ ] VideoPlayer completed.
- [ ] VideoDetails completed.
- [ ] VideoCard completed.
- [ ] VideoGrid completed.
- [ ] UploadModal completed.
- [ ] API service connected.
- [ ] Video selection works.
- [ ] Upload flow works.
- [ ] Streaming works with the backend.
- [ ] Responsive layout completed.