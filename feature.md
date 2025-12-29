# Instagram Story Fetcher

A full-stack application to anonymously fetch and download Instagram stories using Node.js, Express, and Angular.

## Features

-   **Story Fetching**: Retrieve active stories for any public Instagram user.
-   **Media Proxy**: Bypasses CORS restrictions to allow direct playback and download.
-   **Anonymous**: Fetches data server-side; the user viewing the frontend is not logged in.
-   **Download Support**: One-click download for both Images and Videos.
-   **Rate Limiting**: Protects the backend from abuse (10 requests/minute per IP).
-   **Responsive UI**: Modern, dark-themed interface built with Angular.

## Usage Instructions

### Prerequisites

-   Typescript
-   Node.js (v18+)
-   Docker & Docker Compose (optional, for containerized run)
-   Valid Instagram Account Credentials (username & password)

### Running Locally

You can run the application either using Docker (recommended for ease) or manually on your machine.

#### Option 1: Run with Docker (Recommended)

This method ensures you have a consistent environment compatible with the application.

1.  **Configure Credentials**:
    -   Navigate to `backend/` and rename `.env.example` to `.env`.
    -   Add your Instagram credentials in `.env`:
        ```env
        IG_USERNAME=your_username
        IG_PASSWORD=your_password
        ```

2.  **Start the Application**:
    From the root directory of the project, run:
    ```bash
    docker-compose up --build
    ```

3.  **Access**:
    -   Frontend: [http://localhost:4200](http://localhost:4200)
    -   Backend API: [http://localhost:3000](http://localhost:3000)

#### Option 2: Run without Docker

If you prefer to run Node.js and Angular directly.

**Prerequisites**:
-   Node.js (v18 or higher)
-   npm (v9 or higher)

1.  **Setup Backend**:
    ```bash
    cd backend
    npm install
    
    # Configure Environment
    cp .env.example .env
    # Edit .env and add your IG_USERNAME and IG_PASSWORD
    
    # Start Server
    npm run dev
    ```
    The backend will start at `http://localhost:3000`.

2.  **Setup Frontend**:
    Open a new terminal window.
    ```bash
    cd frontend
    npm install
    
    # Start Angular Dev Server
    npm start
    ```
    The frontend will start at `http://localhost:4200`.

### How to Use

1.  Open the application in your browser.
2.  In the input box, enter an **Instagram Username** (e.g., `instagram`) or paste a profile URL.
3.  Click **Fetch Stories**.
4.  View the active stories in the grid.
5.  Click the **Download** button on any story to save it to your device.

## Deployment

The application includes a multi-stage `Dockerfile` in the root directory. This builds the Angular frontend and serves it as static files via the Node.js backend.

1.  **Build**:
    ```bash
    docker build -t insta-fetcher .
    ```
2.  **Run**:
    ```bash
    docker run -p 3000:3000 -e IG_USERNAME=your_user -e IG_PASSWORD=your_pass insta-fetcher
    ```

## FAQ / Troubleshooting

**Q: I log in with Google/Facebook, what password should I use?**
A: The application requires a direct Instagram username and password because it emulates the mobile app.
-   **Solution 1**: Use the "Forgot Password" feature on Instagram to set a direct password for your account.

**Q: Why do I need an account?**
A: Instagram requires authentication to view Stories. The backend acts as a logged-in user to fetch this data for you.
