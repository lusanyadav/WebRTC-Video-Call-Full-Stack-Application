let IS_PROD = true;
const server = IS_PROD
  ? "https://webrtc-video-call-full-stack-application.onrender.com/"
  : "http://localhost:8000";

export default server;
