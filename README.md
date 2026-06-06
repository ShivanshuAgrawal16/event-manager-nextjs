# 🎉 Event Manager

A modern, full-stack event management platform built with **Next.js 16**, **React 19**, **MongoDB**, and **Tailwind CSS**. Discover events, register for them, and manage your registrations all in one place.

## ✨ Features

- 🎯 **Browse Events** - Discover upcoming events with detailed information
- 📝 **Easy Registration** - Register for events with just a few clicks
- 📊 **Personal Dashboard** - Track all your event registrations
- 🔌 **RESTful API** - Complete API for events and registrations
- 📱 **Responsive Design** - Beautiful UI that works on all devices
- ⚡ **Fast Performance** - Optimized with Next.js and Tailwind CSS
- 🔐 **Server Actions** - Secure server-side form submissions
- 🎨 **Modern Stack** - Built with latest React and Next.js features

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17 or later
- npm or yarn
- MongoDB Atlas account (free at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas))

### Installation

1. **Clone or navigate to the project:**

   ```bash
   cd event-manager
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   ```bash
   cp .env.local.example .env.local
   ```

   Update `.env.local` with your MongoDB connection string:

   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster-name.mongodb.net/event-manager?retryWrites=true&w=majority
   NODE_ENV=development
   ```

4. **Start the development server:**

   ```bash
   npm run dev
   ```

5. **Open in browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## 📖 Getting Your MongoDB Connection String

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and log in
3. Create a new database cluster (free tier available)
4. In the "Database Access" section, create a database user
5. In the "Network Access" section, add your IP or allow all (0.0.0.0/0)
6. Click "Connect" → "Drivers" and copy your connection string
7. Replace `<username>`, `<password>`, and cluster details in `.env.local`

## 📁 Project Structure

```
event-manager/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── api/
│   │   │   ├── events/
│   │   │   │   ├── route.js         # GET/POST /api/events
│   │   │   │   └── [id]/
│   │   │   │       └── route.js     # GET/PUT/DELETE /api/events/[id]
│   │   │   └── registrations/
│   │   │       ├── route.js         # GET/POST /api/registrations
│   │   │       └── [id]/
│   │   │           └── route.js     # GET/DELETE /api/registrations/[id]
│   │   ├── dashboard/
│   │   │   ├── page.jsx             # User registrations dashboard
│   │   │   └── loading.jsx          # Loading skeleton
│   │   ├── events/
│   │   │   ├── page.jsx             # Events directory
│   │   │   └── [id]/
│   │   │       └── page.jsx         # Event details with registration
│   │   ├── layout.js                # Root layout
│   │   ├── page.js                  # Home page
│   │   ├── error.jsx                # Error boundary
│   │   ├── not-found.jsx            # 404 page
│   │   └── globals.css              # Global styles
│   ├── actions/
│   │   └── registerAction.js        # Server action for registrations
│   ├── components/
│   │   ├── EventCard.jsx            # Event card component
│   │   └── RegistrationForm.jsx     # Registration form
│   └── lib/
│       ├── dbConnect.js             # MongoDB connection
│       └── models/
│           ├── Event.js             # Event schema
│           └── Registration.js      # Registration schema
├── .env.local.example               # Environment template
├── package.json                     # Dependencies
├── next.config.mjs                  # Next.js config
├── tailwind.config.js               # Tailwind CSS config
├── SETUP.md                         # Detailed setup guide
└── PROJECT_STATUS.md                # Project completion status
```

## 🔌 API Reference

### Events

#### Get all events

```bash
GET /api/events
```

#### Create event

```bash
POST /api/events
Content-Type: application/json

{
  "title": "Tech Conference 2026",
  "description": "Join us for an amazing tech conference",
  "venue": "Convention Center",
  "date": "2026-06-20T10:00:00Z",
  "maxParticipants": 500
}
```

#### Get event by ID

```bash
GET /api/events/[id]
```

#### Update event

```bash
PUT /api/events/[id]
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description"
}
```

#### Delete event

```bash
DELETE /api/events/[id]
```

### Registrations

#### Get registrations

```bash
GET /api/registrations
# Optional filters:
GET /api/registrations?email=john@college.edu
GET /api/registrations?eventId=EVENT_ID
```

#### Create registration

```bash
POST /api/registrations
Content-Type: application/json

{
  "eventId": "EVENT_ID",
  "studentName": "John Doe",
  "contactEmail": "john@college.edu"
}
```

#### Get registration by ID

```bash
GET /api/registrations/[id]
```

#### Cancel registration

```bash
DELETE /api/registrations/[id]
```

## 📊 Data Models

### Event

```javascript
{
  title: String (required),           // Event name
  description: String (required),     // Event description
  venue: String (required),           // Event location
  date: Date (required),              // Event date/time
  maxParticipants: Number (required), // Maximum attendees
  createdAt: Timestamp,               // Creation date
  updatedAt: Timestamp                // Last update date
}
```

### Registration

```javascript
{
  eventId: ObjectId (required),       // Reference to Event
  studentName: String (required),     // Participant name
  contactEmail: String (required),    // Contact email (validated)
  createdAt: Timestamp,               // Registration date
  updatedAt: Timestamp                // Last update date
}
```

## 🎨 Pages

| Route          | Description                                   |
| -------------- | --------------------------------------------- |
| `/`            | Landing page with features and call-to-action |
| `/events`      | Browse all available events                   |
| `/events/[id]` | View event details and register               |
| `/dashboard`   | View personal event registrations             |

## 🛠️ Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🧪 Testing the Application

### Test with curl

**Add a test event:**

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Tech Conference 2026",
    "description": "Join us for an amazing tech conference featuring industry leaders and networking opportunities.",
    "venue": "Convention Center, Downtown",
    "date": "2026-06-20T10:00:00Z",
    "maxParticipants": 500
  }'
```

**Get all events:**

```bash
curl http://localhost:3000/api/events
```

**Get a specific event:**

```bash
curl http://localhost:3000/api/events/EVENT_ID_HERE
```

**Register for an event:**

```bash
curl -X POST http://localhost:3000/api/registrations \
  -H "Content-Type: application/json" \
  -d '{
    "eventId": "EVENT_ID_HERE",
    "studentName": "John Doe",
    "contactEmail": "john@college.edu"
  }'
```

## 🏗️ Build Output

The project successfully builds with:

- ✅ All pages compiled and optimized
- ✅ TypeScript validated
- ✅ Dynamic routes configured
- ✅ Static pages pre-rendered

```
Route (app)
├ ○ /                    (Static)
├ ○ /_not-found          (Static)
├ ƒ /api/events          (Dynamic)
├ ƒ /api/events/[id]     (Dynamic)
├ ƒ /api/registrations   (Dynamic)
├ ƒ /api/registrations/[id] (Dynamic)
├ ƒ /dashboard           (Dynamic)
├ ƒ /events              (Dynamic)
└ ● /events/[id]         (SSG with generateStaticParams)

○  Static       | Prerendered as static content
●  SSG          | Prerendered as static HTML
ƒ  Dynamic      | Server-rendered on demand
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Add `MONGODB_URI` to Environment Variables
5. Click "Deploy"

### Deploy to Other Platforms

For platforms like AWS, Railway, Render, or Heroku:

1. Set the `MONGODB_URI` environment variable
2. Ensure Node.js 18+ is available
3. Build command: `npm run build`
4. Start command: `npm run start`

## 📚 Tech Stack

- **Frontend Framework**: [Next.js 16](https://nextjs.org)
- **UI Library**: [React 19](https://react.dev)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Database**: [MongoDB](https://www.mongodb.com)
- **ODM**: [Mongoose](https://mongoosejs.com)
- **Language**: [JavaScript/JSX](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/learn)
- [Mongoose Documentation](https://mongoosejs.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)

## 🐛 Troubleshooting

### MongoDB Connection Error

- Verify `.env` contains the correct `MONGODB_URI`
- Check that your MongoDB cluster is active
- Ensure your IP address is whitelisted in MongoDB Atlas Network Access

### Build Errors

- Run `npm install` to ensure all dependencies are installed
- Delete `.next` folder and rebuild: `rm -rf .next && npm run build`
- Check Node.js version: `node --version` (requires 18.17+)
