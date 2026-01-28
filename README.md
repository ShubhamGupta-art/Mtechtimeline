# Class Timeline Board

A minimal, professional, mobile-first timeline application for class academic updates.

## Features
- **Authenticated Access**: Secure login for class members.
- **Chronological Timeline**: View updates month-wise.
- **Rich Posts**: Include subjects, professors, events, and images.
- **Academic Hierarchy**: Clear distinction between contributors and content.
- **Dark Theme**: Minimalist, distraction-free academic design.

## Tech Stack
- **Frontend**: React, Tailwind CSS, Lucide React
- **Backend**: Appwrite (Auth, Database, Storage)

## Setup Instructions

### 1. Appwrite Configuration
1.  Create a project in [Appwrite Cloud](https://cloud.appwrite.io).
2.  Create a Database and a Collection named `posts`.
3.  Add the following attributes to `posts`:
    - `authorName` (string)
    - `authorRoll` (string)
    - `subjectName` (string, optional)
    - `professorName` (string, optional)
    - `eventName` (string, optional)
    - `content` (string, required, long text)
    - `imageIds` (array of strings, optional)
    - `createdAt` (datetime, required)
    - `monthKey` (string, required, e.g., "2026-01")
4.  Create a Storage Bucket named `images`.
5.  Update `src/lib/appwrite.js` with your Project ID, Database ID, Collection ID, and Bucket ID.

### 2. Local Installation
1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## Design System
- **Background**: `#0a0a0a`
- **Cards**: `#171717`
- **Accent**: Indigo/Blue (`#3b82f6`)
- **Typography**: System Sans-serif (Inter/Roboto preferred)
