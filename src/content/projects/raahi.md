---
title: 'Raahi: Assistive Navigation for the Visually Impaired'
summary: 'A computer-vision system that finds a walkable path and spots obstacles in real time, using OpenCV, a custom-trained CNN and YOLO, with a NodeMCU + ultrasonic sensor hardware prototype.'
category: personal
period: 'Aug 2020 – Sep 2020'
role: 'Team project · Innerve data science hackathon (IGDTU, 2020)'
stack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'YOLO', 'OpenCV', 'NodeMCU']
links:
  - { label: 'Project write-up', url: 'https://adityakarn.github.io/innerve' }
  - { label: 'GitHub', url: 'https://github.com/AdityaKarn/innerve-hackathon' }
order: 8
featured: true
---

## The idea

Raahi means "traveller" in Hindi. The goal was a navigation aid for visually impaired people that does two things a cane can't: **find a valid path ahead** (including where the road curves) and **warn about incoming obstacles** such as people, vehicles and animals.

## How it works

### 1. Path detection, two ways

- **Classical CV baseline:** an OpenCV pipeline using **Canny edge detection** and **Hough transforms** to find lane and path boundaries.
- **CNN model:** to get past the limits of the hand-tuned pipeline, we built a small **OpenCV labelling tool**, labelled video frames with the valid path to walk, and trained a **sequential CNN (Keras)** that predicts the path and the direction to go.

<img src="https://raw.githubusercontent.com/AdityaKarn/innerve-hackathon/master/CNN_lane_detection/cnn1.jpg" alt="CNN predicting a walkable path on a road frame" loading="lazy" />

### 2. Obstacle detection

- **YOLOv3** (Darknet-53 backbone) with pretrained weights detects people, vehicles and animals in the frame.
- Applied **non-max suppression** and a confidence threshold to remove overlapping boxes, then mapped YOLO's box outputs back to image coordinates and drew them with OpenCV.

<img src="https://raw.githubusercontent.com/AdityaKarn/innerve-hackathon/master/YOLO/yolo1.png" alt="YOLO detecting objects on a street scene" loading="lazy" />

### 3. Hardware prototype

A working prototype with a **NodeMCU** microcontroller and **ultrasonic sensors** added distance sensing to the vision models.

## Where it could go next

Run the models on a phone or a dedicated device and add **text-to-speech guidance** ("turn slightly left, obstacle ahead") so the system can be used hands-free.
