# ParkNav - System Architecture

## 1. Architecture Overview

ParkNav follows a modular architecture that separates the mobile interface, application services, navigation logic and data persistence.

The architecture is designed to support maintainability, testability and future expansion.

## 2. Technology Stack

### Mobile Application

- React Native
- Expo
- TypeScript
- React Navigation

### Backend

- Node.js
- Express
- TypeScript
- REST API

### Data Storage

- SQLite for local persistence and offline functionality.
- Firebase Authentication for future account management.
- Cloud Firestore for future shared data and synchronisation.

### Navigation and Positioning

- Accelerometer
- Gyroscope
- Magnetometer
- Barometer, where supported
- Pedestrian dead reckoning
- Graph-based path representation
- Dijkstra's shortest-path algorithm

### Development Tools

- Visual Studio Code
- Git and GitHub
- Jest
- ESLint
- Prettier
- GitHub Actions

## 3. Architectural Components

### 3.1 Mobile Application Layer

Responsible for user interaction, parking information capture, navigation displays and session management.

### 3.2 Application Services Layer

Contains application-specific services:

- Parking Service
- Tracking Service
- Positioning Service
- Navigation Service

### 3.3 Core Navigation Layer

Contains the main navigation and positioning logic:

- Sensor Processing
- Position Estimation
- Graph Engine
- Dijkstra Algorithm
- Drift Correction

This layer should remain independent of the mobile interface wherever possible.

### 3.4 Persistence Layer

Responsible for storing parking sessions, recorded paths, landmarks and navigation graphs.

SQLite will support local storage, while cloud services may support future synchronisation.

## 4. Navigation Data Flow

1. Mobile sensors collect movement information.
2. Sensor Processing interprets the readings.
3. Positioning Service estimates user movement.
4. Graph Engine constructs or updates the recorded indoor path.
5. Navigation Service determines the route to the saved vehicle.
6. Dijkstra's algorithm calculates the shortest available path.
7. The mobile interface presents navigation instructions.

## 5. Graph Representation

The indoor environment will be represented as a weighted graph.

- Nodes represent entrances, turns, landmarks, lifts and parking locations.
- Edges represent traversable connections.
- Edge weights represent estimated travel distances.

The graph will support route calculation and recognition of previously visited locations.

## 6. Architectural Principles

- Separation of concerns.
- Modular components.
- Offline-first functionality.
- Testable navigation algorithms.
- Explicit handling of positioning uncertainty.
- Secure handling of user information.

## 7. Technical Considerations

Indoor positioning is subject to accumulated sensor error and drift.

The system will investigate landmark-based correction and user-confirmed anchors to improve position estimates.

Sensor capabilities and permissions will be validated on supported physical devices before finalising the implementation approach.
