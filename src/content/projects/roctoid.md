---
title: 'Roctoid: Real-Time Multiplayer Gesture Game'
summary: 'Rock-paper-scissors played over a live video call. Each player’s hand gesture is recognized in the browser with TensorFlow.js, and the game state is kept in sync between players with Socket.IO.'
category: personal
period: 'Nov 2020 – Apr 2021'
role: 'Team project (3 developers)'
stack: ['Node.js', 'Express', 'Socket.IO', 'TensorFlow.js', 'WebRTC (PeerJS)']
metrics:
  - { value: '< 1s', label: 'sync latency between players' }
links:
  - { label: 'Live app', url: 'https://roctoid-deployment.onrender.com/' }
note: 'Hosted on a free tier: the first load can take up to a minute while the server wakes up.'
order: 7
featured: true
---

## The idea

Rock-paper-scissors, but you actually throw your hand at the webcam. Two players join a room, see each other on a live video call, and play a **best-of-6** match where a machine-learning model reads each throw.

## How it works

- **Gesture recognition in the browser.** An image-classification model (TensorFlow.js) runs on the player's webcam feed and classifies each throw as rock, paper or scissors. Inference happens on the client, so no video is sent to a server for prediction.
- **Rooms and real-time game state.** A Node.js/Express server with **Socket.IO** manages rooms (create a room, share the link, join; a room is capped at two players), starts a synchronized countdown for both players, and exchanges results and scores.
- **Live video.** Players see each other over a peer-to-peer **WebRTC** call (PeerJS).
- **In-game chat** over the same socket connection.

## Result

Streaming and synchronization between players run with **sub-second latency**, so both players see the countdown and the result at the same moment.

Built with a team of three as an NSUT student project.
