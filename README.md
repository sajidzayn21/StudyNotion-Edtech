# StudyNotion - EdTech Platform

A full-stack online learning platform where students can browse and purchase courses, and instructors can create and sell their content.

## Tech Stack

**Frontend:** React, Tailwind CSS(v4), Redux Toolkit  
**Backend:** Node.js, Express.js, MongoDB  
**Other:** Cloudinary (media storage), Razorpay (payments)

## Features

- Course browsing and purchasing
- Video streaming for course content
- Instructor dashboard for course creation
- Student progress tracking
- Secure payment integration
- Admin panel for platform management

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB
- Git

### Installation

1. Clone the repo
```bash
git clone https://github.com/sajidzayn21/StudyNotion-Edtech.git
cd StudyNotion-Edtech
```

2. Install dependencies
```bash
npm install
cd server && npm install
cd .. && npm install concurrently
```

3. Set up environment variables

Create `.env` in root:
```
REACT_APP_BASE_URL=http://localhost:4000/api/v1
REACT_APP_RAZORPAY_KEY=your_key
```

Create `.env` in server folder:
```
MONGODB_URL=your_mongodb_url
JWT_SECRET=your_secret
RAZORPAY_KEY=your_key
RAZORPAY_SECRET=your_secret
CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
CLOUDINARY_FOLDER_NAME=your_folder_name
MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email
MAIL_PASS=your_password
PORT=4000
```

4. Run the application
```bash
# Start both frontend and backend together
npm run dev

# Or run separately:
# Frontend only: npm start
# Backend only: npm run server
```

Visit http://localhost:5173 to see the app.

## Available Scripts

- `npm run dev` - Start both frontend and backend concurrently
- `npm start` - Start frontend only (Vite dev server)
- `npm run server` - Start backend only
- `npm run build` - Build for production

## Contributing

Feel free to open issues and pull requests. All contributions are welcome!

## License

MIT License - see LICENSE file for details.
