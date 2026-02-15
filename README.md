# 🌌 NASA APOD Explorer

A modern, responsive web application that dynamically fetches and displays NASA’s Astronomy Picture of the Day (APOD) using NASA’s official public API.

This project demonstrates real-world frontend development skills, including asynchronous JavaScript, API integration, caching strategies, and dynamic UI rendering.

---

## 🚀 Live Demo

👉 Add your deployed link here (GitHub Pages / Netlify / Vercel)

---

## ✨ Features

- 📅 View APOD by selecting any past date  
- 🎲 Random image generator  
- 📆 One-click “Today” button  
- 🖼 Supports both image and video media types  
- 💾 LocalStorage caching for faster reloads  
- ⏳ Loading state management with async handling  
- ⛔ Future date validation  
- 🌠 Animated starfield background  
- 🔗 High-resolution image support  

---

## 🧠 Technical Highlights

- Asynchronous programming using `async/await.`
- REST API integration
- Error handling with `try/catch/finally.y`
- Conditional DOM rendering based on media type
- Dynamic URL construction
- Client-side caching strategy
- Responsive UI design
- Clean separation of concerns (HTML / CSS / JS)

---

## 🛠 Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- NASA Open API

API Endpoint:
https://api.nasa.gov/planetary/apod

---

## 📦 How It Works

1. User selects a date or triggers random mode.
2. The application constructs a dynamic API URL.
3. A fetch request retrieves data from NASA servers.
4. Results are cached locally using `localStorage`.
5. Media is rendered dynamically based on `media_type`.
6. Errors are handled gracefully with user feedback.

---

## 🔒 Edge Case Handling

- Prevents future date selection
- Disables buttons during API requests
- Handles API failures gracefully
- Supports both image and embedded video content
- Uses cached data when available to reduce API calls

---

## 📂 Project Structure


---

## 🎯 Purpose of This Project

This application demonstrates practical frontend engineering skills, including:

- Working with third-party APIs
- Managing asynchronous data flows
- Implementing client-side caching
- Designing responsive and interactive interfaces
- Writing maintainable, readable code

---

## 🌍 Future Improvements

- Favorites system with persistent storage
- Previous / Next navigation
- Search history tracking
- Dark / Light theme toggle
- Deployment automation
- Unit testing for API logic

---

## 👨‍💻 Author

Developed by **[Your Name]**  
Computer Science student focused on building scalable and user-centered web applications.

---

## 🛰 Credits

Powered by NASA’s Astronomy Picture of the Day API.  
https://api.nasa.gov/
