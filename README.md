# Campus Notifications Platform

A professional microservice-based platform for managing and prioritizing campus notifications (Placements, Results, and Events).

## Project Structure

- **/notification_app_fe**: React-based frontend dashboard with a vibrant dark-mode glassmorphism UI.
- **/notification_app_be**: Priority sorting algorithm implementation using a Min-Heap (Stage 1 logic).
- **/logging_middleware**: Reusable logging module to capture application lifecycle events and API interactions.
- **notification_system_design.md**: Technical documentation detailing the architecture and prioritization logic.

## Features

- **Priority Inbox**: Intelligent sorting based on weights (Placement > Result > Event) and time-recency.
- **Real-time API Connectivity**: Securely connects to the notification server using OAuth-style authentication.
- **Vibrant UI**: Built with React and Material UI, featuring glassmorphism and fully responsive layouts.
- **State Tracking**: Monitors viewed vs. unread notifications locally.
- **Comprehensive Logging**: Captures and transmits logs (debug, info, warn, error) to the central evaluation server.

## Getting Started

1. Navigate to `notification_app_fe`.
2. Install dependencies: `npm install`.
3. Start the dev server: `npm run dev`.
4. Access the dashboard at `http://localhost:3000`.

## Technical Implementation

The system uses a custom Heap-based algorithm to maintain the Top 'N' notifications efficiently, ensuring O(log N) insertion time. The frontend communicates through a secure proxy to handle cross-origin requests and utilizes a centralized authentication service for token management.
