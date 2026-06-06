# Event Manager - Setup Guide

A modern event management platform built with **Next.js 16**, **MongoDB**, **Tailwind CSS**, and **React 19**. This application allows users to discover events, register for them, and track their registrations from a personal dashboard.

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.17 or later
- **npm** or **yarn**
- **MongoDB Atlas** account (free tier available at https://www.mongodb.com/cloud/atlas)

### 1. Clone or Setup the Project

```bash
cd event-manager
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory by copying from `.env.local.example`:

```bash
cp .env.local.example .env.local
```

Then update `.env.local` with your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://username:password@cluster-name.mongodb.net/event-manager?retryWrites=true&w=majority
NODE_ENV=development
```

**Getting MongoDB URI:**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Click "Connect" → "Drivers"
5. Copy the connection string
6. Replace `<password>` and `<username>` with your credentials

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
event-manager/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── events/
│   │   │   │   ├── route.js           # GET/POST all events
│   │   │   │   └── [id]/
│   │   │   │       └── route.js       # GET/PUT/DELETE individual events
│   │   │   └── registrations/
│   │   │       ├── route.js           # GET/POST all registrations
│   │   │       └── [id]/
│   │   │           └── route.js       # GET/DELETE individual registrations
│   │   ├── dashboard/
│   │   │   ├── page.jsx               # User registrations dashboard
│   │   │   └── loading.jsx            # Loading skeleton
│   │   ├── events/
│   │   │   ├── page.jsx               # Events directory listing
│   │   │   └── [id]/
│   │   │       └── page.jsx           # Event details & registration
│   │   ├── layout.js                  # Root layout with metadata
│   │   ├── page.js                    # Home/landing page
│   │   └── globals.css                # Global styles
│   ├── actions/
│   │   └── registerAction.js          # Server action for registrations
│   ├── components/
│   │   ├── EventCard.jsx              # Event card component
│   │   └── RegistrationForm.jsx       # Registration form component
│   └── lib/
│       ├── dbConnect.js               # MongoDB connection
│       └── models/
│           ├── Event.js               # Event schema
│           └── Registration.js        # Registration schema
├── .env.local.example                 # Environment variables template
├── package.json                       # Dependencies
├── next.config.mjs                    # Next.js configuration
├── tailwind.config.js                 # Tailwind CSS config
└── README.md                          # Project documentation
```

## 🗂️ API Endpoints

### Events

- **GET** `/api/events` - Get all events
- **POST** `/api/events` - Create a new event
- **GET** `/api/events/[id]` - Get event by ID
- **PUT** `/api/events/[id]` - Update event
- **DELETE** `/api/events/[id]` - Delete event

### Registrations

- **GET** `/api/registrations` - Get all registrations (supports `?email=` and `?eventId=` filters)
- **POST** `/api/registrations` - Create new registration
- **GET** `/api/registrations/[id]` - Get registration by ID
- **DELETE** `/api/registrations/[id]` - Cancel registration

## 🎨 Features

### Pages

1. **Home** (`/`) - Landing page with features and CTA
2. **Events Directory** (`/events`) - Browse all available events
3. **Event Details** (`/events/[id]`) - View event details and register
4. **Dashboard** (`/dashboard`) - View personal registrations

### Components

- **EventCard** - Displays event summary with link to details
- **RegistrationForm** - Form for registering to events with validation

### Server Actions

- **registerForEvent** - Server-side registration handler with cache revalidation

## 📊 Data Models

### Event Schema

```javascript
{
  title: String (required),
  description: String (required),
  venue: String (required),
  date: Date (required),
  maxParticipants: Number (required),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Registration Schema

```javascript
{
  eventId: ObjectId (required, ref: Event),
  studentName: String (required),
  contactEmail: String (required, validated),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## 🛠️ Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🔧 Technologies Used

- **Next.js 16** - React framework with file-based routing
- **React 19** - UI library
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Tailwind CSS** - Utility-first CSS framework
- **Next.js API Routes** - Backend endpoints
- **Server Actions** - Form submissions and mutations
- **Static Generation** - Pre-generated event pages

## 📝 Adding Sample Data

You can use any MongoDB client (Compass, MongoDB Atlas UI) to add events:

```javascript
// Sample Event Document
{
  title: "Tech Conference 2026",
  description: "Join us for an amazing tech conference featuring industry leaders...",
  venue: "Convention Center, Downtown",
  date: ISODate("2026-06-20T10:00:00Z"),
  maxParticipants: 500
}
```

## 🐛 Troubleshooting

### MongoDB Connection Error

- Verify `.env.local` has the correct `MONGODB_URI`
- Check MongoDB cluster is active in Atlas
- Ensure IP address is whitelisted in Atlas security settings

### Events Not Loading

- Check MongoDB connection in browser console
- Verify Event collection exists in database
- Check network tab for API responses

### Registration Issues

- Ensure email format is valid
- Check MongoDB Registration collection has write permissions
- Verify eventId exists and is valid ObjectId

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in [Vercel](https://vercel.com)
3. Add `MONGODB_URI` to environment variables
4. Deploy

### Other Platforms

Add the `MONGODB_URI` environment variable to your deployment platform before deploying.

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Mongoose Documentation](https://mongoosejs.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)

## 📄 License

This project is open source and available under the MIT License.

## 👥 Support

For issues or questions, please check the GitHub repository or contact the development team.
