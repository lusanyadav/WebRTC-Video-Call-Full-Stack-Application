# 🎥 Real-Time Video Conferencing Platform
### 🚀 Full-Stack WebRTC Communication Suite

**🔗 Hosted Link:** [https://webrtc-video-call-full-stack-application-87mn.onrender.com/](https://webrtc-video-call-full-stack-application-87mn.onrender.com/)

---

## 👨‍💻 Project Overview

This is a high-performance, production-ready video conferencing application designed for seamless peer-to-peer communication. By leveraging **WebRTC** for ultra-low latency media streaming and the **MERN Stack** for robust management, the platform provides a professional-grade meeting experience.

* **Objective:** Deliver high-quality audio, video, and screen sharing with zero lag.
* **Architecture:** Scalable Node.js backend with a modern React.js frontend.
* **Core Tech:** WebRTC, Socket.io, and MongoDB.

---

## 🚀 Key Features

* **⚡ P2P Media Streaming:** Ultra-low latency video and audio transmission.
* **🖥️ Screen Sharing:** High-definition collaborative screen broadcasting.
* **💬 Instant Messaging:** Real-time chat synchronization during live meetings.
* **🔒 Secure Access:** JWT-protected rooms with guest and registered user access.
* **📱 Responsive UI:** Mobile-first design optimized for all screen sizes.
* **⚙️ Performance:** Global state management reducing component complexity by **10%**.

---

## 🛠️ Technical Stack

### **Frontend & UI**
* **React.js:** Component-driven architecture for a fast, modular UI.
* **Material UI:** Professional design system for a polished user experience.
* **React Router DOM:** Efficient SPA navigation and meeting routing.
* **Context API:** Centralized state management for media streams and auth.

### **Backend & Real-Time**
* **Node.js & Express:** Scalable API handling and room management.
* **Socket.io:** Reliable signaling server for meeting handshakes.
* **WebRTC:** Direct browser-to-browser data and media exchange.

### **Database & Security**
* **MongoDB:** Document-based storage for meeting history and user profiles.
* **JWT (JSON Web Tokens):** Secure, stateless session authorization.
* **Bcrypt.js:** Advanced encryption for sensitive user data.

---

## 🏗️ Architecture & Signaling Flow



The application utilizes a **Signaling Architecture** to connect users without requiring heavy media servers:

1.  **Discovery:** Participants connect via Socket.io to identify active users in a meeting room.
2.  **Negotiation:** The system exchanges **SDP (Session Description Protocol)** offers/answers to agree on media codecs and resolutions.
3.  **ICE Exchange:** Network information (IPs and Ports) is shared to find the fastest connection path.
4.  **P2P Link:** Once established, media flows directly between peers, ensuring maximum privacy and minimal server load.

---

## 📬 Connect With Me

<a href="https://github.com/lusanyadav">
  <img src="https://img.shields.io/badge/GitHub-lusanyadav-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
</a>
<a href="https://www.linkedin.com/in/lusanyadav/">
  <img src="https://img.shields.io/badge/LinkedIn-Lusan%20Yadav-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
</a>

---
*Created with ❤️ by Lusan Yadav*
