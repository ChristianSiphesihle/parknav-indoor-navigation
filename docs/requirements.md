# ParkNav - System Requirements

## 1. Project Overview

ParkNav is an indoor parking recovery and navigation system designed to help users locate their parked vehicles in large and complex parking facilities.

The system uses mobile device sensors, recorded walking paths, indoor landmarks and graph-based navigation to guide users back to their vehicles.

## 2. Problem Statement

Users frequently experience difficulty locating their parked vehicles in large shopping malls and multi-level parking facilities.

Conventional GPS navigation may be unreliable indoors, while users may forget their parking floors, bay numbers and walking routes.

ParkNav aims to address this problem through recorded parking information and indoor route reconstruction.

## 3. Project Objectives

- Allow users to record their parking location.
- Store parking floor, bay number and vehicle photographs.
- Track user movement using supported mobile device sensors.
- Represent recorded indoor walking paths using a graph.
- Identify landmarks and floor transitions.
- Calculate routes using Dijkstra's shortest-path algorithm.
- Provide understandable directions back to the parked vehicle.
- Communicate positioning uncertainty where necessary.

## 4. Functional Requirements

### FR-01: Parking Location Recording

The system shall allow users to save their parking location.

### FR-02: Parking Information

The system shall support recording the parking floor, bay number and vehicle photograph.

### FR-03: Movement Tracking

The system shall collect supported mobile sensor information to estimate user movement.

### FR-04: Indoor Path Representation

The system shall represent recorded walking paths using graph nodes and edges.

### FR-05: Landmark Identification

The system shall allow important indoor landmarks to be recorded.

### FR-06: Route Calculation

The system shall calculate a route to the saved parking location using Dijkstra's algorithm.

### FR-07: Navigation Instructions

The system shall provide understandable directions using recorded landmarks and route information.

### FR-08: Position Correction

The system shall support position correction using recognised or user-confirmed anchors.

## 5. Non-Functional Requirements

- Reliability: Navigation should handle imperfect sensor readings.
- Usability: The interface should be simple and understandable.
- Performance: Route calculations should execute efficiently.
- Privacy: Personal information and location data should be protected.
- Maintainability: Components should have clearly separated responsibilities.
- Offline Support: Core parking and navigation functionality should work without continuous internet connectivity.

## 6. Initial Project Scope

The initial version will focus on recording parking information, capturing indoor walking paths, constructing a navigation graph and calculating routes back to the vehicle.

Advanced shared mall maps, QR infrastructure and collaborative mapping are considered future enhancements.
