# Instagram Posting App

A simple Instagram-like application that allows users to create posts with images, like posts, and add comments. The application is built with vanilla JavaScript for the frontend and uses Firebase (Firestore & Cloud Functions) for the backend.

## Features

- **View Posts**: Displays a feed of posts with images, captions, likes, and comments.
- **Create Post**: Upload an image and add a caption to create a new post.
- **Like Posts**: Click the "Like" button to increment the like count.
- **Comment**: Add comments to posts.
- **Backend Integration**: All data (posts, likes, comments) is persisted in Firebase Firestore.

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Firebase Cloud Functions (Node.js)
- **Database**: Firebase Firestore

## Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [Firebase CLI](https://firebase.google.com/docs/cli) (`npm install -g firebase-tools`)

## Setup Instructions

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Arjun2811/InstagramPosting.git
    cd InstagramPosting
    ```

2.  **Install Backend Dependencies**
    Navigate to the `functions` directory and install the necessary Node.js packages:
    ```bash
    cd functions
    npm install
    cd ..
    ```

3.  **Firebase Setup**
    - Log in to Firebase:
      ```bash
      firebase login
      ```
    - Initialize the project (if not already configured):
      ```bash
      firebase init
      ```
      *Select **Firestore** and **Emulators** when prompted.*

## Running the Application

1.  **Start the Firebase Emulators**
    This will start the local backend server (Cloud Functions and Firestore):
    ```bash
    firebase emulators:start
    ```
    *Note the port for the functions emulator (usually 5001). If it's different, you may need to update the API URLs in `file.js`.*

2.  **Run the Frontend**
    Simply open `index.html` in your web browser.
    
    *For a better experience, you can use a simple HTTP server:*
    ```bash
    npx http-server .
    ```

## Project Structure

- `index.html`: Main entry point for the frontend.
- `style.css`: Styles for the application.
- `file.js`: Frontend logic (DOM manipulation, API calls).
- `functions/`: Contains the backend code (Cloud Functions).
  - `index.js`: Defines the API endpoints (`createPost`, `getPosts`, `updateLikes`, `addComment`).

## API Endpoints

- `GET /getPosts`: Fetch all posts from Firestore.
- `POST /createPost`: Create a new post (requires `caption` and `imageUrl`).
- `POST /updateLikes`: Increment likes for a post (requires `postId`).
- `POST /addComment`: Add a comment to a post (requires `postId` and `comment`).
