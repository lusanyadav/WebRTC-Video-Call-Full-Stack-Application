

import React, { useEffect, useRef, useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import io from "socket.io-client";
import "../styles/VideoComponent.css";
import VideocamIcon from "@mui/icons-material/Videocam";
import CallEndIcon from "@mui/icons-material/CallEnd";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";
import IconButton from "@mui/material/IconButton";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import ScreenShareIcon from "@mui/icons-material/ScreenShare";
import StopScreenShareIcon from "@mui/icons-material/StopScreenShare";
import ChatIcon from "@mui/icons-material/Chat";
import { useNavigate } from "react-router-dom";
import Badge from "@mui/material/Badge";
import server from "../environment";

const server_url = server;
var connections = {};
const peerConfigConnections = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

const VideoMeet = () => {
  var socketRef = useRef();
  let socketIdRef = useRef();
  let localVideoRef = useRef();

  let [videoAvailable, setVideoAvailable] = useState(true);
  let [audioAvailable, setAudioAvailable] = useState(true);

  let [video, setVideo] = useState(true);
  let [audio, setAudio] = useState(true);
  let [screen, setScreen] = useState(false);

  let [showModal, setModal] = useState(false);
  let [screenAvailable, setScreenAvailable] = useState(false);
  let [messages, setMessages] = useState([]);
  let [message, setMessage] = useState("");
  let [newMessages, setNewMessages] = useState(0);
  let [askForUsername, setAskForUsername] = useState(true);
  let [username, setUsername] = useState("");

  let [videos, setVideos] = useState([]);
  let routeTo = useNavigate();

  const getPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      if (stream) {
        window.localStream = stream;
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      }
      if (navigator.mediaDevices.getDisplayMedia) {
        setScreenAvailable(true);
      }
    } catch (error) {
      console.log("Permission Error: ", error);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  useEffect(() => {
    if (window.localStream) {
      window.localStream
        .getVideoTracks()
        .forEach((track) => (track.enabled = video));
      window.localStream
        .getAudioTracks()
        .forEach((track) => (track.enabled = audio));
    }
  }, [video, audio]);

  useEffect(() => {
    if (!askForUsername && window.localStream && localVideoRef.current) {
      localVideoRef.current.srcObject = window.localStream;
    }
  }, [askForUsername]);

  const getUserMediaSuccess = (stream) => {
    window.localStream = stream;
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = stream;
    }

    for (let id in connections) {
      if (id === socketIdRef.current) continue;
      const videoTrack = stream.getVideoTracks()[0];

      connections[id].getSenders().forEach((sender) => {
        if (sender.track && sender.track.kind === "video") {
          sender.replaceTrack(videoTrack);
        }
      });
    }
  };

  const getUserMedia = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then(getUserMediaSuccess)
      .catch((e) => console.log(e));
  };

  const getDisplayMediaSuccess = (stream) => {
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = stream;
    }

    const screenTrack = stream.getVideoTracks()[0];

    for (let id in connections) {
      if (id === socketIdRef.current) continue;

      let senders = connections[id].getSenders();
      let sender = senders.find((s) => s.track && s.track.kind === "video");

      if (sender) {
        sender.replaceTrack(screenTrack);
      }
    }

    screenTrack.onended = () => {
      setScreen(false);
      getUserMedia();
    };
  };

  const handleScreenShare = () => {
    if (!screen) {
      navigator.mediaDevices
        .getDisplayMedia({ video: true })
        .then(getDisplayMediaSuccess)
        .then(() => setScreen(true))
        .catch((e) => console.log(e));
    } else {
      setScreen(false);
      getUserMedia();
    }
  };

  const connectToSocketServer = () => {
    socketRef.current = io(server_url, { secure: false });
    socketRef.current.on("signal", gotMessageFromServer);
    socketRef.current.on("connect", () => {
      socketRef.current.emit("join-call", window.location.href);
      socketIdRef.current = socketRef.current.id;
      socketRef.current.on("chat-message", addMessage);
      socketRef.current.on("user-left", (id) => {
        setVideos((vids) => vids.filter((v) => v.socketId !== id));
      });
      socketRef.current.on("user-joined", (id, clients) => {
        clients.forEach((socketListId) => {
          connections[socketListId] = new RTCPeerConnection(
            peerConfigConnections
          );
          connections[socketListId].onicecandidate = (event) => {
            if (event.candidate !== null)
              socketRef.current.emit(
                "signal",
                socketListId,
                JSON.stringify({ ice: event.candidate })
              );
          };
          connections[socketListId].onaddstream = (event) => {
            setVideos((prevVideos) => {
              const videoExists = prevVideos.find(
                (v) => v.socketId === socketListId
              );
              if (videoExists)
                return prevVideos.map((v) =>
                  v.socketId === socketListId
                    ? { ...v, stream: event.stream }
                    : v
                );
              return [
                ...prevVideos,
                { socketId: socketListId, stream: event.stream },
              ];
            });
          };
          if (window.localStream)
            connections[socketListId].addStream(window.localStream);
        });

        if (id === socketIdRef.current) {
          for (let id2 in connections) {
            if (id2 === socketIdRef.current) continue;
            connections[id2].createOffer().then((desc) => {
              connections[id2].setLocalDescription(desc).then(() => {
                socketRef.current.emit(
                  "signal",
                  id2,
                  JSON.stringify({ sdp: connections[id2].localDescription })
                );
              });
            });
          }
        }
      });
    });
  };

  const gotMessageFromServer = (fromId, message) => {
    var signal = JSON.parse(message);
    if (fromId !== socketIdRef.current) {
      if (signal.sdp) {
        connections[fromId]
          .setRemoteDescription(new RTCSessionDescription(signal.sdp))
          .then(() => {
            if (signal.sdp.type === "offer") {
              connections[fromId].createAnswer().then((desc) => {
                connections[fromId].setLocalDescription(desc).then(() => {
                  socketRef.current.emit(
                    "signal",
                    fromId,
                    JSON.stringify({
                      sdp: connections[fromId].localDescription,
                    })
                  );
                });
              });
            }
          });
      }
      if (signal.ice)
        connections[fromId].addIceCandidate(new RTCIceCandidate(signal.ice));
    }
  };

  const addMessage = (data, sender, socketIdSender) => {
    setMessages((prev) => [...prev, { sender: sender, data: data }]);
    if (socketIdRef.current !== socketIdSender)
      setNewMessages((prev) => prev + 1);
  };

  const connect = () => {
    setAskForUsername(false);
    connectToSocketServer();
  };

  const handleVideo = () => setVideo(!video);
  const handleAudio = () => setAudio(!audio);
  const handleEndCall = () => {
    try {
      if (window.localStream)
        window.localStream.getTracks().forEach((track) => track.stop());
    } catch (e) {}
    routeTo("/home");
  };

  const sendMessage = () => {
    socketRef.current.emit("chat-message", message, username);
    setMessage("");
  };

  return (
    <div className="mainContainer">
      {askForUsername === true ? (
        <div className="lobbyContainer">
          <div className="lobbyInput">
            <h2 style={{ color: "black", marginBottom: "20px" }}>
              Enter a lobby
            </h2>
            <TextField
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              variant="outlined"
              fullWidth
            />
            <Button
              variant="contained"
              onClick={connect}
              style={{ marginTop: "20px" }}
              fullWidth
            >
              Join Meeting
            </Button>
          </div>
          <div className="lobbyVideo">
            <video ref={localVideoRef} autoPlay muted></video>
          </div>
        </div>
      ) : (
        <div className="meetVideoContainer">
          <div className={`meetingWrapper ${showModal ? "chatOpen" : ""}`}>
            <div className="videoSection">
              {/* Added dynamic class 'singleRemote' when only one person is in the call */}
              <div
                className={`conferenceView ${
                  videos.length === 1 ? "singleRemote" : ""
                }`}
              >
                {videos.map((v) => (
                  <div key={v.socketId} className="remoteVideoContainer">
                    <video
                      ref={(ref) => {
                        if (ref) ref.srcObject = v.stream;
                      }}
                      autoPlay
                    ></video>
                  </div>
                ))}
              </div>
            </div>

            {showModal && (
              <div className="chatRoom">
                <div className="chatContainer">
                  <div className="chatHeader">
                    <h3>Chat</h3>
                    <IconButton
                      onClick={() => setModal(false)}
                      style={{ color: "white" }}
                    >
                      <ChatIcon />
                    </IconButton>
                  </div>
                  <div className="chattingDisplay">
                    {messages.map((item, index) => (
                      <div key={index} className="messageItem">
                        <p className="messageSender">{item.sender}</p>
                        <p className="messageData">{item.data}</p>
                      </div>
                    ))}
                  </div>
                  <div className="chattingArea">
                    <TextField
                      label="Message"
                      variant="outlined"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      size="small"
                      fullWidth
                      sx={{
                        input: { color: "white" },
                        label: { color: "gray" },
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            borderColor: "rgba(255,255,255,0.3)",
                          },
                        },
                      }}
                    />
                    <Button variant="contained" onClick={sendMessage}>
                      Send
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <video
            className={`meetUserVideo ${!video ? "videoOff" : ""}`}
            ref={localVideoRef}
            autoPlay
            muted
          ></video>
          {!video && <div className="videoPausedOverlay">Video Paused</div>}

          <div className="buttonContainers">
            {/* ... IconButtons (keep them exactly as they are) */}
            <IconButton onClick={handleVideo} className="controlBtn">
              {video ? <VideocamIcon /> : <VideocamOffIcon color="error" />}
            </IconButton>
            <IconButton onClick={handleAudio} className="controlBtn">
              {audio ? <MicIcon /> : <MicOffIcon color="error" />}
            </IconButton>
            {screenAvailable && (
              <IconButton onClick={handleScreenShare} className="controlBtn">
                {screen ? (
                  <StopScreenShareIcon color="primary" />
                ) : (
                  <ScreenShareIcon />
                )}
              </IconButton>
            )}
            <Badge badgeContent={newMessages} color="secondary">
              <IconButton
                onClick={() => {
                  setModal(!showModal);
                  setNewMessages(0);
                }}
                className="controlBtn"
              >
                <ChatIcon />
              </IconButton>
            </Badge>
            <IconButton onClick={handleEndCall} className="controlBtn endCall">
              <CallEndIcon />
            </IconButton>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoMeet;