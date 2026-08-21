# PulseChat: Real-Time Chat Application & Showcase Landing Page

A production-ready real-time messaging platform and modern marketing landing page built as part of the Frontend Developer Take-Home Assignment.

Built with **Next.js**, **TypeScript**, **Tailwind CSS**, and real-time communication capabilities, focusing on clean architecture, responsive design, and a polished user experience.

---

## 🔗 Live Links
* **Chat Workspace:** [https://pulse-chat-five-sigma.vercel.app/chat](https://pulse-chat-five-sigma.vercel.app/chat)
* **Landing Page:** [https://pulse-chat-five-sigma.vercel.app/](https://pulse-chat-five-sigma.vercel.app/chat)
* **API Documentation:** ./docs/API_DOC.md

---

## ✨ Features

### Authentication

* Login using phone number and name
* Automatic user creation for new phone numbers
* Persistent authentication using stored access token

### Conversations

* Search users by name or phone number
* Start one-to-one conversations
* Create group conversations
* Conversation sidebar with recent activity

### Messaging

* Real-time message updates
* Distinct incoming and outgoing message bubbles
* Message timestamps
* Send message validation
* Auto-scroll to latest messages
* Smart scroll behavior that prevents forced scrolling while reading older messages

### User Experience

* Responsive design for desktop and mobile
* Loading states
* Empty states
* Error handling and recovery
* Modern UI with smooth interactions

### Landing Page

* Product showcase
* Feature highlights
* Interactive product presentation
* Responsive marketing experience

---

## 🛠 Tech Stack

### Frontend

* Next.js (App Router)
* TypeScript
* React
* Tailwind CSS

### Real-Time & Communication

* Socket.io Client
* REST API Integration

### Utilities

* Custom React Hooks
* Local Storage Authentication
* Responsive Layout Components

---

## 📂 Project Structure

```text
app/
├── chat/
│   └── page.tsx
├── login/
│   └── page.tsx
├── page.tsx
└── src/
    ├── components/
    │   └── chat/
    │       ├── chatHeader.tsx
    │       ├── messageBubble.tsx
    │       ├── messageComposer.tsx
    │       ├── messageList.tsx
    │       ├── newChatModal.tsx
    │       └── sidebar.tsx
    ├── hooks/
    │   ├── useChatScroll.ts
    │   └── useSocket.ts
    ├── lib/
    │   └── api.ts
    └── types/
        └── chat.ts
```

---

## 🚀 Local Development

### Prerequisites

* Node.js 18+
* npm, pnpm, or yarn

### Installation

Clone the repository:

```bash
git clone https://github.com/aniksikder/pulsechat.git
cd pulsechat
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Visit:

```text
http://localhost:3000
```

---

## ⚙️ Environment Variables

Create a `.env.local` file if you want to customize API endpoints.

```env
NEXT_PUBLIC_API_URL=https://frontend-task-chatapp.onrender.com/api
NEXT_PUBLIC_SOCKET_URL=https://frontend-task-chatapp.onrender.com
```

---

## 📖 API Documentation

Detailed API documentation is available in:

```text
API_DOC.md
```

The documentation includes:

* Authentication endpoints
* User search
* Conversation management
* Group conversations
* Messaging endpoints
* Request/response examples
* Error handling strategy

---

# Part 3: Thought Process & Implementation Notes

## Architecture Decisions

The application uses Next.js App Router and TypeScript to provide a scalable and maintainable foundation.

The codebase is organized by responsibility:

* Components for UI rendering
* Hooks for reusable behavior
* API layer for backend communication
* Shared types for consistency

Custom hooks were used for:

* Socket connection management
* Chat scrolling behavior

This separation helps reduce coupling and improves maintainability.

### Trade-offs Considered

* Local storage authentication was used for simplicity and alignment with the assignment scope.
* A more production-focused implementation would use secure HTTP-only cookies and token refresh flows.
* Socket-based updates were preferred to frequent polling to improve responsiveness and reduce unnecessary requests.

---

## Design Decisions

The UI was designed around a clean messaging-first experience.

Key design goals:

* Keep conversations easy to scan
* Clearly distinguish incoming and outgoing messages
* Minimize distractions
* Prioritize readability and usability

The landing page follows a modern SaaS design style while focusing on product communication rather than decorative elements.

---

## AI Usage

AI tools were used as productivity assistants during development.

Usage included:

* Architecture brainstorming
* API documentation structuring
* UI copy refinement
* Debugging assistance
* Code review suggestions

All application architecture, implementation decisions, business logic integration, component structure, and final code were reviewed and adapted manually before inclusion.

Madagascar

---

## Future Improvements

Given additional time, I would consider:

* Message reactions
* Read receipts
* Infinite message history
* Message editing and deletion
* Push notifications
* Offline caching
* End-to-end testing
* Improved accessibility audits

---

## API Issues Encountered

No major API issues were encountered during development.

Minor assumptions were made regarding:

* Authentication token persistence
* Real-time event payload consistency
* Search result handling

Where necessary, defensive error handling and fallback states were implemented to ensure a stable user experience.

---

## Author

**Anik Sikder**
Frontend Developer

Portfolio: https://www.aniksikder.me
