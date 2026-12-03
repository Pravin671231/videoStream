# Software Requirements Specification (SRS)

## Project: MERN Stack Video Streaming Website

**Document Version:** 1.1  
**Project Type:** Single Page Application (SPA)  
**Purpose:** Learning and educational project

---

# 1. Introduction

## 1.1 Project Overview

The Video Streaming Website is a simple web application developed using the MERN stack.

Users can upload video files, view uploaded videos in a grid layout, and play videos through a video player using HTTP-based streaming.

The application uses **MongoDB GridFS** to store video files and retrieve them as streams. Video metadata is stored in MongoDB.

The project focuses on learning:

- Video uploading
- Multipart form-data
- MongoDB GridFS
- Binary data handling
- Node.js streams
- HTTP Range Requests
- HTTP video streaming
- React and backend integration

---

## 1.2 Project Objectives

- Build a Single Page Application using React.
- Learn frontend and backend integration.
- Upload video files using Multer.
- Store video files using MongoDB GridFS.
- Store video metadata in MongoDB.
- Display uploaded videos in a grid layout.
- Implement video streaming using Node.js streams.
- Understand Buffer and binary data.
- Understand HTTP Range Requests.
- Stream video data from MongoDB GridFS to the browser.

---

# 2. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| Vite | Frontend development server |
| JavaScript | Application programming |
| Tailwind CSS | UI styling |
| Redux Toolkit | Global state management |
| React Router | SPA navigation |
| React Icons | Icons |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database and video storage |
| Mongoose | Database modeling |
| Multer | Video file uploading |
| GridFS | Video file storage and streaming |
| Buffer | Binary data handling |
| Node.js Streams | Video streaming |
| HTML Video | Video playback |

---

# 3. Project Scope

## 3.1 Included Features

1. Home page.
2. Video upload page.
3. Video grid display.
4. Video details.
5. Video playback.
6. Video streaming.
7. Video file storage using MongoDB GridFS.
8. MongoDB metadata storage.
9. HTTP Range Request support.
10. Node.js stream-based video delivery.

## 3.2 Excluded Features

- User authentication.
- Registration and login.
- Search functionality.
- Like and dislike.
- Comments.
- Watch history.
- Categories.
- User profiles.
- Admin dashboard.
- Docker.
- CI/CD pipeline.
- TypeScript.
- Cloud video storage.
- FFmpeg.
- HLS/DASH adaptive streaming.

---

# 4. Functional Requirements

## FR-01: Home Page

- The application must display uploaded videos.
- Videos must appear in a responsive grid layout.
- Each video card must display a thumbnail or video preview, title, and basic information.
- Users must be able to select a video.

---

## FR-02: Video Upload

- Users must be able to select a video file.
- Users must enter a video title.
- Users must enter a video description.
- Users must upload the selected video.
- The backend must handle uploads using Multer.
- The uploaded video must be stored in MongoDB GridFS.
- Video metadata must be saved in MongoDB.
- The GridFS file ID must be associated with the video metadata.

---

## FR-03: Video Display

- The frontend must retrieve uploaded video information from the backend.
- The frontend must display videos in grid format.
- Newly uploaded videos must appear in the grid after successful upload.
- Each video must contain enough information to identify its GridFS file.

---

## FR-04: Video Playback

- Users must be able to click a video card.
- The application must navigate to the video player page.
- The video player must load the selected video through the streaming API.
- Users must be able to:
  - Play
  - Pause
  - Seek
  - Adjust volume
  - Use fullscreen controls

---

## FR-05: Video Streaming

- The backend must provide a video streaming API.
- The backend must retrieve video files from MongoDB GridFS.
- The backend must use Node.js streams to deliver video data.
- The backend must support HTTP Range Requests.
- The backend must return HTTP `206 Partial Content` for valid partial requests.
- The browser must be able to play the video without downloading the complete file first.
- The backend must avoid loading the complete video into memory.

---

# 5. Non-Functional Requirements

## 5.1 Performance

- Video files should be streamed in chunks.
- GridFS data should be read using streams.
- The backend should avoid loading entire large video files into memory.
- The frontend should display loading indicators when necessary.
- Video playback should begin without requiring the complete video to be downloaded.

---

## 5.2 Usability

- The application should have a simple user interface.
- Navigation should be easy.
- The upload process should be straightforward.
- The application should support desktop and mobile layouts.
- Video playback should use the browser's native video controls.

---

## 5.3 File Handling

- Only supported video formats should be accepted.
- File size should have a configurable limit.
- Invalid uploads should return meaningful error messages.
- Missing GridFS files should be handled safely.
- Invalid video IDs should return appropriate error responses.

---

# 6. System Architecture

## 6.1 High-Level Architecture

```text
React Frontend
      ↓
Redux Toolkit
      ↓
REST API
      ↓
Node.js + Express
      ↓
Multer
      ↓
MongoDB GridFS
      ↓
GridFS Read Stream
      ↓
HTTP Response
      ↓
HTML Video Player
```

MongoDB is responsible for storing both:

1. Video metadata.
2. Video file data through GridFS.

---

## 6.2 Frontend Architecture

- **Components:** Reusable UI components.
- **Pages:** Home, Upload, Watch.
- **Features:** Redux video state.
- **Services:** Backend API communication.
- **App:** Main application configuration.

---

## 6.3 Backend Architecture

- **Routes:** Define API endpoints.
- **Controllers:** Handle HTTP requests and responses.
- **Models:** Define MongoDB metadata schemas.
- **Middleware:** Handle file uploads.
- **Config:** Database and GridFS configuration.
- **GridFS:** Store and retrieve video files.
- **Streams:** Stream video data to the client.

---

# 7. Application Pages

## 7.1 Home Page

**Route:** `/`

Requirements:

- Display all uploaded videos.
- Show videos in a responsive grid.
- Allow users to open a video.
- Retrieve video metadata from the backend.

---

## 7.2 Upload Page

**Route:** `/upload`

Requirements:

- Video file input.
- Title input.
- Description input.
- Upload button.
- Upload progress or loading indicator.
- Upload success and error messages.

---

## 7.3 Watch Page

**Route:** `/watch/:videoId`

Requirements:

- Display selected video.
- Load video through the GridFS streaming API.
- Provide video playback controls.
- Display video title and description.

---

# 8. Backend API Requirements

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/videos/upload` | Upload video to GridFS |
| GET | `/api/videos` | Get all video metadata |
| GET | `/api/videos/:id` | Get video details |
| GET | `/api/videos/:id/stream` | Stream video from GridFS |

---

## 8.1 Upload API

### Endpoint

```text
POST /api/videos/upload
```

### Request

The request must use:

```text
multipart/form-data
```

Example fields:

```text
title
description
video
```

### Upload Process

```text
Client
  ↓
multipart/form-data
  ↓
Express
  ↓
Multer
  ↓
GridFS Upload Stream
  ↓
MongoDB
```

The GridFS file ID must be stored with the video's metadata.

---

# 9. GridFS Storage Requirements

MongoDB GridFS is used for storing video files.

GridFS divides large files into smaller chunks and stores them in MongoDB.

The standard GridFS collections are:

```text
videos.files
videos.chunks
```

where `videos` is the GridFS bucket name.

The application should configure a GridFS bucket, for example:

```text
videoBucket
```

which creates:

```text
videoBucket.files
videoBucket.chunks
```

---

## 9.1 GridFS File Information

GridFS maintains information such as:

| Field | Description |
|---|---|
| _id | GridFS file ID |
| length | File size |
| chunkSize | GridFS chunk size |
| uploadDate | Upload date |
| filename | Stored filename |
| metadata | Additional file information |

---

# 10. Database Requirements

## 10.1 Video Metadata Collection

**Collection Name:** `videos`

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Video metadata ID |
| title | String | Video title |
| description | String | Video description |
| gridfsFileId | ObjectId | GridFS file ID |
| filename | String | GridFS stored filename |
| originalName | String | Original uploaded filename |
| mimeType | String | Video MIME type |
| size | Number | File size in bytes |
| thumbnail | String | Optional thumbnail information |
| createdAt | Date | Upload date |
| updatedAt | Date | Last update date |

### Important

The `fileId` connects the video metadata document to the actual video stored in GridFS.

Example:

```text
videos collection
        |
        | fileId
        ↓
GridFS files collection
        |
        ↓
GridFS chunks collection
```

---

# 11. Video Upload and Streaming Workflow

## 11.1 Upload Workflow

1. User selects a video.
2. User enters title and description.
3. React sends `multipart/form-data`.
4. Express receives the request.
5. Multer processes the uploaded video.
6. Backend creates a GridFS upload stream.
7. Video data is written into MongoDB GridFS.
8. GridFS generates a file ID.
9. Backend stores video metadata in the `videos` collection.
10. The GridFS file ID is stored as `fileId`.
11. Backend sends a successful response.
12. Frontend refreshes the video grid.

### Flow

```text
React
  ↓
FormData
  ↓
Express
  ↓
Multer
  ↓
GridFS Upload Stream
  ↓
MongoDB GridFS
  ↓
fileId
  ↓
Video Metadata Collection
```

---

# 12. Video Streaming Workflow

1. User selects a video.
2. React navigates to the Watch page.
3. HTML Video Player requests the streaming endpoint.
4. Browser sends an HTTP Range header.
5. Express receives the request.
6. Backend finds the video metadata using `videoId`.
7. Backend retrieves the corresponding GridFS `fileId`.
8. Backend retrieves the GridFS file.
9. Backend validates the requested byte range.
10. Backend creates a GridFS read stream.
11. GridFS reads the required video chunks.
12. Node.js streams the data to the HTTP response.
13. Server returns `206 Partial Content`.
14. Browser receives the video data.
15. HTML Video Player continues playback and requests additional ranges when required.

### Flow

```text
HTML Video Player
        ↓
HTTP Range Request
        ↓
Express Streaming API
        ↓
Video Metadata
        ↓
GridFS fileId
        ↓
GridFS
        ↓
GridFS Read Stream
        ↓
HTTP Response
        ↓
HTML Video Player
```

---

# 13. HTTP Range Request Requirements

The streaming endpoint must support HTTP Range Requests.

### Endpoint

```text
GET /api/videos/:id/stream
```

### Example Request

```http
GET /api/videos/123/stream
Range: bytes=0-
```

### Successful Response

```http
HTTP/1.1 206 Partial Content
Content-Type: video/mp4
Accept-Ranges: bytes
Content-Range: bytes 0-1048575/52428800
Content-Length: 1048576
```

The exact byte range depends on the browser request and the size of the video.

---

## 13.1 Required Response Headers

For a valid Range Request:

```text
Status: 206 Partial Content
Content-Type: video/mp4
Accept-Ranges: bytes
Content-Range: bytes START-END/TOTAL
Content-Length: LENGTH
```

---

## 13.2 Invalid Range

If the requested byte range is invalid, the server must return:

```text
HTTP 416 Range Not Satisfiable
```

---

# 14. Buffer and Streams

## 14.1 Buffer

Node.js `Buffer` represents binary data.

Video files are binary data, so Buffer can be used when handling small pieces of video data.

However, the application should avoid loading an entire large video into a Buffer.

---

## 14.2 Streams

Streams allow video data to be processed incrementally.

For this project, GridFS should provide the video data through a read stream.

Conceptually:

```text
MongoDB GridFS
      ↓
Read Stream
      ↓
HTTP Response
      ↓
Browser
```

This prevents the application from unnecessarily loading the complete video file into memory.

---

# 15. Project Folder Structure

## Frontend

```text
client/
└── src/
    ├── app/
    │   └── store.js
    ├── components/
    │   ├── Navbar.jsx
    │   ├── VideoCard.jsx
    │   └── VideoPlayer.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── Upload.jsx
    │   └── Watch.jsx
    ├── features/
    │   └── videos/
    │       └── videoSlice.js
    ├── services/
    │   └── api.js
    ├── App.jsx
    └── main.jsx
```

---

## Backend

```text
server/
└── src/
    ├── config/
    │   ├── db.js
    │   └── gridfs.js
    ├── models/
    │   └── Video.js
    ├── controllers/
    │   └── videoController.js
    ├── routes/
    │   └── videoRoutes.js
    ├── middleware/
    │   └── uploadMiddleware.js
    ├── services/
    │   └── videoStreamService.js
    ├── app.js
    └── server.js
```

### Important Change

The previous local filesystem directory:

```text
uploads/
└── videos/
```

is **not required**.

Video files are stored in MongoDB GridFS instead.

---

# 16. Error Handling Requirements

The backend should handle the following errors:

| Error | Response |
|---|---|
| Missing video file | 400 Bad Request |
| Unsupported video type | 400 Bad Request |
| File exceeds size limit | 400/413 |
| Invalid video ID | 400 Bad Request |
| Video metadata not found | 404 Not Found |
| GridFS file not found | 404 Not Found |
| Invalid Range Request | 416 Range Not Satisfiable |
| Database error | 500 Internal Server Error |
| GridFS streaming error | 500 Internal Server Error |

---

# 17. Security and Validation

The application should:

- Validate uploaded MIME types.
- Validate video file extensions.
- Configure a maximum upload size.
- Validate MongoDB ObjectIds.
- Prevent invalid GridFS file access.
- Handle missing files safely.
- Avoid exposing unnecessary database information.
- Validate title and description fields.

---

# 18. Project Completion Criteria

The project will be considered complete when:

- [ ] React + Vite frontend runs successfully.
- [ ] Tailwind CSS is configured.
- [ ] Redux Toolkit is configured.
- [ ] Express backend runs successfully.
- [ ] MongoDB connection works.
- [ ] GridFS is configured.
- [ ] Users can upload video files.
- [ ] Multer processes uploaded videos.
- [ ] Uploaded videos are stored in GridFS.
- [ ] MongoDB stores video metadata.
- [ ] GridFS file ID is stored with video metadata.
- [ ] Uploaded videos appear in a grid.
- [ ] Users can open and play uploaded videos.
- [ ] HTTP Range Requests work.
- [ ] Backend retrieves videos from GridFS.
- [ ] Backend streams video using Node.js/GridFS streams.
- [ ] Browser successfully plays streamed videos.
- [ ] Invalid Range Requests return `416`.
- [ ] Missing GridFS files are handled correctly.

---

# 19. Final Project Outcome

The final application will be a simple **MERN Stack Video Streaming Single Page Application using MongoDB GridFS**.

Users can:

1. Upload videos.
2. Store video files in MongoDB GridFS.
3. Store video metadata in MongoDB.
4. View uploaded videos in a grid.
5. Select a video.
6. Request video data through HTTP Range Requests.
7. Stream and play the selected video.
8. Seek through the video without downloading the complete file.

## Main Learning Outcome

Understand how the following technologies work together:

```text
React
   ↓
Redux Toolkit
   ↓
REST API
   ↓
Node.js + Express
   ↓
Multer
   ↓
MongoDB
   ↓
GridFS
   ↓
Node.js Streams
   ↓
HTTP Range Requests
   ↓
HTML Video Player
```

The primary technical learning is how **large binary video files can be stored in MongoDB GridFS and streamed to a browser using Node.js streams and HTTP Range Requests**.

**End of Document**