import { Server } from "socket.io";

let connections = {};
let messages = {};
let timeOnline = {};
export const connectToSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST", "PUT", "DELETE"],
            allowedHeaders: ["*"],
            credentials: true
        }
    });

    io.on("connection", (socket) => {
        console.log("something connected");
        socket.on("join-call", (path) => {
            
            if (connections[path] === undefined) {
                connections[path] = [];
            }

            connections[path].push(socket.id);
            timeOnline[socket.id] = new Date();
            
            for (let i = 0; i < connections[path].length; i++){
                const socketId = connections[path][i];
                io.to(socketId).emit("user-joined", socket.id, connections[path]);
            }

            if (messages[path] !== undefined) {
                
                for (let i = 0; i < messages[path].length; i++){
                    io.to(socket.id).emit(
                      "chat-message",
                      messages[path][i]["data"],
                      messages[path][i]["sender"],
                      messages[path][i]["socket-id-sender"]
                    );
                }
            }

        })

        socket.on("signal", (toId, message) => {
            
            io.to(toId).emit("signal", socket.id, message);
        })

        socket.on("chat-message", (data, sender) => {
            
            let matchingRoom = null;
            //matchingRoom == path (meeting path)
            for (const path in connections) {
                for (let i = 0; i < connections[path].length; i++){
                    
                    if (connections[path][i] == socket.id) {
                        matchingRoom = path;
                        break;
                    }
                }

                if (matchingRoom) {
                    break;
                }
            }

            if (!matchingRoom) {
                return;
            }

            if (messages[matchingRoom] === undefined) {
                messages[matchingRoom] = [];
            }
            
            messages[matchingRoom].push({
                "sender": sender,
                "data": data,
                "socket-id-sender":socket.id
            })

            console.log("message", ":", data, sender);
            
            for (let i = 0; i < connections[matchingRoom].length; i++){

                const socketId = connections[matchingRoom][i];

                io.to(socketId).emit("chat-message", data, sender, socket.id);
            }  
            
        })

        socket.on("disconnect", () => {
            
            var diffTime = Math.abs(timeOnline[socket.id] - new Date());

            let leftRoom = null;

            for (const path in connections) {
                if (connections[path].includes(socket.id)) {
                    leftRoom = path;
                    break;
                }
            }

            if (!leftRoom) {
                return;
            }

            for (let i = 0; i < connections[leftRoom].length; i++){
                let socketId = connections[leftRoom][i];
                io.to(socketId).emit("user-left", socket.id);
            }

            connections[leftRoom] = connections[leftRoom].filter((socketId) => {
                return socketId != socket.id;
            })

            if (connections[leftRoom].length === 0) {
                delete connections[leftRoom];
            }
            
        })
    })

    return io;
}

/*

Final clear understanding of connections

connections is an object
connections = { }

Each key in connections
[path]


represents one meeting / webinar / room

Each value is an array
connections[path] = [ ... ]


That array stores all socket IDs currently connected to that meeting

Each element of the array is a socket ID (string)
"s1"
"s2"
"s3"

Example structure
connections = {
  "/meeting-1": ["s1", "s2", "s3"],
  "/webinar-2": ["s4"]
};

What this means in plain English

connections is an object where each key is a meeting path, and its value is an array of socket IDs of users who are currently connected to that meeting.

*/











/*

1️⃣ What exactly is messages?

messages is an object (dictionary)
let messages = {};


It stores chat history per meeting (path).

2️⃣ Structure of messages
Conceptual structure
messages = {
  [path]: [ messageObject, messageObject, ... ]
}

Real example
messages = {
  "/meeting-1": [
    {
      data: "Hello everyone",
      sender: "Lusan",
      "socket-id-sender": "s1"
    },
    {
      data: "Hi!",
      sender: "Rahul",
      "socket-id-sender": "s2"
    }
  ],

  "/webinar-2": [
    {
      data: "Welcome to the webinar",
      sender: "Host",
      "socket-id-sender": "s9"
    }
  ]
};

So in one sentence (your words, polished)

messages is an object where each key is a meeting path, and its value is an array of message objects. Each message object contains the sender’s name, the sender’s socket ID, and the actual message.
*/