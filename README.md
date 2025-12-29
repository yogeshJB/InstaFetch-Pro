# InstaFetch Pro 🚀

**InstaFetch Pro** is a robust, full-stack media retrieval engine designed to streamline the archival of ephemeral social media content. This project demonstrates advanced API integration, media stream proxying, and a high-performance UI/UX.

---

## 🛠️ Tech Stack & Skills

**Frontend & Mobile** ![Angular](https://img.shields.io/badge/angular-%23DD0031.svg?style=for-the-badge&logo=angular&logoColor=white)
![Ionic](https://img.shields.io/badge/Ionic-%233880FF.svg?style=for-the-badge&logo=Ionic&logoColor=white)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

**Backend & Real-time** ![NodeJS](https://img.shields.io/badge/node.js-%2343853D.svg?style=for-the-badge&logo=node.js&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-black?style=for-the-badge&logo=socket.io&badgeColor=010101)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)

**Infrastructure & Payments** ![AWS](https://img.shields.io/badge/AWS-%23FF9900.svg?style=for-the-badge&logo=amazon-aws&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=Stripe&logoColor=white)
![PayPal](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=PayPal&logoColor=white)

---

## 🌟 Key Features
* **Dynamic Media Fetching:** Direct interfacing with Instagram’s internal endpoints to retrieve active Story reels.
* **Intelligent Backend Proxy:** Custom Node.js middleware to bypass CORS limitations and handle secure media streaming.
* **HD Downloader:** Client-side Blob processing logic that ensures media is saved in its original resolution.
* **Session Management:** Secure handling of authentication cookies to access authorized content.
* **Responsive Dashboard:** A clean, mobile-first interface optimized for rapid content discovery.

## 🏗️ Engineering Challenges
> **The Challenge:** Instagram’s security headers prevent browsers from downloading media directly from their servers (CORS).
>
> **The Solution:** I implemented a **Server-Side Proxy Architecture**. When a user requests a download, the Node.js backend fetches the raw data stream, attaches the appropriate `Content-Disposition` headers, and pipes it back to the Angular frontend as a downloadable file.

---

## 🚀 Getting Started

### 1. Prerequisites
* Node.js (v16+)
* Angular CLI
* Instagram Session Cookies (for authentication)

### 2. Installation
```bash
# Clone the repository
git clone [https://github.com/yogeshJB/InstaFetch-Pro.git](https://github.com/yogeshJB/InstaFetch-Pro.git)

# Install Backend dependencies
cd backend
npm install

# Install Frontend dependencies
cd ../frontend
npm install
```

### 3. Environment Setup
Create a .env file in the backend directory:
```
PORT=3000
IG_USERNAME=your_username_here
IG_PASSWORD=your_password_here
```

### 4. Running the Application
```bash
# Start the backend server
npm run dev

# Start the Angular development server
ng serve
```

### 5. Accessing the Application
Open your browser and navigate to `http://localhost:4200` to access the application.


```
---

### 📜 License & Usage (Final Part)

```markdown

### ⚖️ Disclaimer
This tool is strictly for **educational and research purposes**. 
* It is designed to demonstrate full-stack engineering patterns (Proxying, Blob handling, and API integration). 
* I do not encourage or support the unauthorized downloading of copyrighted content. 
* Use this tool responsibly and in accordance with Instagram's [Terms of Use](https://help.instagram.com/581066165581870).
```