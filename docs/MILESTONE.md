# MERN Video Streaming Website — Project Milestone

## Project Goal

Build and deploy a single-page MERN video streaming application. Users can upload videos, view recommended videos, select a video, and stream it using HTTP Range Requests.

### Technology Stack

- Frontend: React, Vite, JavaScript, Tailwind CSS
- State management: Redux Toolkit, React Redux
- Icons: React Icons
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- File storage: MongoDB GridFS
- Upload handling: Multer
- Streaming: Node.js Streams, GridFS, HTTP Range Requests
- Deployment: MongoDB Atlas, Render

## Milestone 1 — Complete Application and Deployment

**Total issues: 11**

**Progress: 0/11**

### Issue #01 — Client and Server Initial Setup

**Client setup**

- [ ] Create React + Vite frontend using JavaScript.
- [ ] Configure Tailwind CSS.
- [ ] Install Redux Toolkit and React Redux.
- [ ] Install React Icons.
- [ ] Create the initial frontend folder structure.
- [ ] Configure the frontend development server.

**Server setup**

- [ ] Initialize Node.js backend project.
- [ ] Configure Express.js server.
- [ ] Install Express, Mongoose, Multer, dotenv, and cors.
- [ ] Configure environment variables.
- [ ] Configure CORS and JSON middleware.
- [ ] Create the initial backend folder structure.
- [ ] Configure the backend development server.
- [ ] Verify client and server run successfully.

### Issue #02 — Initial Deployment Setup with MongoDB Atlas and Render

- [ ] Create a MongoDB Atlas account and project.
- [ ] Create the initial database and database user.
- [ ] Configure MongoDB network access.
- [ ] Obtain and configure the MongoDB connection string.
- [ ] Create a Render account.
- [ ] Understand Render Web Services and Static Sites.
- [ ] Connect the project GitHub repository to Render.
- [ ] Understand development and production environment variables.
- [ ] Prepare initial deployment configuration.

### Issue #03 — Backend Architecture and MongoDB Connection

- [ ] Organize backend folder structure.
- [ ] Configure Express server and environment variables.
- [ ] Connect MongoDB Atlas using Mongoose.
- [ ] Initialize GridFSBucket after database connection.
- [ ] Create `gridfs.js`.
- [ ] Create Video metadata model.
- [ ] Include `fileId` to link metadata with GridFS files.

### Issue #04 — Frontend Single-Page Layout

- [ ] Create the main application layout.
- [ ] Build Navbar, VideoPlayer, VideoDetails, and VideoGrid.
- [ ] Add responsive styling.
- [ ] Keep the application on a single page.
- [ ] Do not create separate Home, Upload, or Watch pages.

### Issue #05 — Video Grid and Upload Modal

- [ ] Display recommended videos in a responsive two-column grid.
- [ ] Create reusable VideoCard component.
- [ ] Open upload modal from the Upload button.
- [ ] Add video title and file inputs.
- [ ] Add modal close, loading, success, and error states.

### Issue #06 — Redux Toolkit and API Integration

- [ ] Configure Redux store.
- [ ] Create videoSlice.
- [ ] Manage video list and selected video.
- [ ] Manage loading, uploading, and error states.
- [ ] Create API service.
- [ ] Fetch videos from the backend.
- [ ] Update the main player when a video is selected.

### Issue #07 — Video Upload with Multer and GridFS

- [ ] Configure Multer for multipart/form-data.
- [ ] Validate video file type and size.
- [ ] Upload video using a GridFS upload stream.
- [ ] Save video metadata in MongoDB.
- [ ] Store the GridFS file ID in metadata.
- [ ] Connect the upload modal to the backend.

**Storage rule:** Do not store uploaded videos in a local `uploads/videos` folder.

### Issue #08 — Video Details and Selected Video

- [ ] Create API to retrieve video metadata.
- [ ] Display selected video title and description.
- [ ] Connect selected video state to the player.
- [ ] Prepare the video streaming URL.
- [ ] Keep video selection on the same page.

### Issue #09 — Understand Buffer, Streams, GridFS, and HTTP Range

- [ ] Learn binary data and Buffer.
- [ ] Understand readable and writable streams.
- [ ] Understand GridFS files and chunks.
- [ ] Understand GridFS upload and download streams.
- [ ] Learn HTTP Range Requests.
- [ ] Understand `206 Partial Content`.
- [ ] Understand `416 Range Not Satisfiable`.
- [ ] Understand streaming without loading the entire video into memory.

### Issue #10 — Implement HTTP Range Video Streaming and Test

- [ ] Create `GET /api/videos/:id/stream`.
- [ ] Find video metadata and its GridFS file.
- [ ] Read and validate the Range header.
- [ ] Calculate requested byte ranges.
- [ ] Set the appropriate response headers.
- [ ] Stream video data using GridFS download streams.
- [ ] Return `206 Partial Content` for valid ranges.
- [ ] Return `416 Range Not Satisfiable` for invalid ranges.
- [ ] Handle missing videos and files.
- [ ] Connect the HTML video element to the streaming API.
- [ ] Test play, pause, seek, volume, and fullscreen.
- [ ] Verify video upload and GridFS storage.
- [ ] Verify metadata and `fileId`.
- [ ] Test Range Requests in browser DevTools.
- [ ] Verify `206`, `Content-Range`, and `416` responses.
- [ ] Test missing video and invalid range scenarios.

**Important:** Do not use `fs.createReadStream()` for video streaming.

### Issue #11 — Final Production Deployment and Verification

- [ ] Configure production MongoDB Atlas connection string.
- [ ] Configure backend production environment variables.
- [ ] Deploy backend as a Render Web Service.
- [ ] Deploy frontend as a Render Static Site.
- [ ] Configure frontend production API URL.
- [ ] Configure CORS for the deployed frontend.
- [ ] Verify backend connects to MongoDB Atlas.
- [ ] Verify GridFS initializes after database connection.
- [ ] Verify production video upload.
- [ ] Verify video metadata and GridFS file storage.
- [ ] Verify production video streaming and seeking.
- [ ] Verify HTTP Range responses.
- [ ] Confirm no secrets are committed to GitHub.

## Final Application Architecture

React Frontend → Express Backend → MongoDB Atlas → GridFS → Video Streaming → Browser Video Player

## Completion Criteria

- [ ] Client and server initial setup completed.
- [ ] Initial MongoDB Atlas and Render setup completed.
- [ ] Users can upload videos.
- [ ] Videos are stored in MongoDB GridFS.
- [ ] Video metadata is stored in MongoDB.
- [ ] Recommended videos display correctly.
- [ ] Selecting a video updates the main player.
- [ ] Videos stream using HTTP Range Requests.
- [ ] Valid ranges return `206 Partial Content`.
- [ ] Invalid ranges return `416 Range Not Satisfiable`.
- [ ] Application is deployed successfully on Render.
- [ ] Production upload and streaming verified.

## Development Rules

- [ ] Complete one issue at a time.
- [ ] Explain the purpose before providing code.
- [ ] Provide complete code with exact file paths.
- [ ] Use JavaScript and JSX.
- [ ] Verify each issue before marking it complete.
- [ ] Update milestone progress after each completed issue.
- [ ] Do not introduce features outside the agreed project scope.