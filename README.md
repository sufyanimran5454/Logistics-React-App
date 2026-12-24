# 🚚 SwiftShip Logistics & Delivery Web Application

SwiftShip is a modern, responsive logistics and parcel delivery web application built using React.js and JavaScript. It provides a simple and efficient platform for customers to book shipments, calculate delivery prices, and track parcels, while administrators can manage shipments and monitor delivery operations.

## 🌟 Project Overview

SwiftShip aims to simplify the parcel delivery experience with a user-friendly interface, transparent shipping prices, and real-time-style shipment status tracking.

Inspired by logistics services like TCS and DHL, SwiftShip introduces a custom startup vision focused on easy shipping management, small business support, and customer convenience.

## ✨ Features

### 🔐 Authentication
- Customer registration and login
- Logout functionality
- Persistent login sessions
- Protected routes
- Public and private routing
- Role-based access control for customers and administrators

### 📦 Shipment Booking
- Create new shipment bookings
- Enter sender and receiver information
- Select pickup and delivery cities
- Specify parcel weight and category
- Choose Standard or Express delivery
- Automatically calculate shipping prices
- Generate unique tracking IDs

### 👤 Customer Dashboard
- View personal shipment history
- Monitor shipment statuses
- Search shipments by tracking ID or destination
- Filter shipments by status
- Cancel pending shipments
- View shipping costs and shipment details

### 📍 Parcel Tracking
- Public shipment tracking
- Search parcels using tracking IDs
- Visual shipment status timeline
- View shipment activity history
- Track progress from booking to delivery

### 🛠️ Admin Dispatch Panel
- View all shipment records
- Monitor total shipments and revenue
- View pending and in-transit parcels
- Update shipment statuses
- Add dispatch notes
- Delete shipment records
- Manage delivery operations

### 💾 Data Persistence
- LocalStorage-based data storage
- Persistent user sessions
- Saved shipment records
- Context API for global state management
- useReducer for structured state updates

### 📱 Responsive Design
- Modern logistics startup interface
- Responsive desktop, tablet, and mobile layouts
- Dashboard cards and shipment tables
- Mobile-friendly navigation
- Custom UI with smooth interactions

## 🧰 Tech Stack

- React.js
- JavaScript (ES6+)
- Vite
- React Router DOM
- Context API
- useReducer
- LocalStorage
- Tailwind CSS
- Custom CSS
- Lucide React Icons

## 🔑 Demo Credentials

### Customer Account
- **Email:** customer@swiftship.demo
- **Password:** Customer123!

### Admin Account
- **Email:** admin@swiftship.demo
- **Password:** Admin123!

Demo accounts and sample shipment data are automatically initialized when the application starts.

## 🚀 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sufyanimran5454/Logistics-React-App.git
```

### 2. Open the Project

```bash
cd swiftship-logistics
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit the localhost URL provided by Vite, usually:

```text
http://localhost:5173
```

## 🏗️ Production Build

To create a production-ready build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 🌐 Live Deployment

The application can be deployed using Vercel.

1. Upload the project to GitHub.
2. Visit https://vercel.com
3. Import your GitHub repository.
4. Select Vite as the framework.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Click Deploy.

## 🗺️ Application Routes

| Route | Description |
|---|---|
| `/` | Public landing page |
| `/track` | Public parcel tracking |
| `/track/:trackingId` | Track a specific shipment |
| `/login` | User login |
| `/register` | Customer registration |
| `/dashboard` | Customer shipment dashboard |
| `/dashboard/new` | Create a shipment |
| `/admin` | Admin dispatch panel |
| `*` | 404 Not Found page |

## 💡 Product Vision & Unique Selling Proposition

SwiftShip focuses on making logistics simple, transparent, and accessible for individuals and small online businesses.

### Our USP
- Simple shipment booking experience
- Transparent shipping price calculation
- Easy-to-use parcel tracking timeline
- Customer-focused shipment dashboard
- Small business-friendly delivery management
- Dedicated admin dispatch management

## 🔮 Future Improvements

- Firebase or Supabase authentication
- Cloud-based shipment database
- Real-time parcel tracking
- Email and SMS delivery notifications
- Google Maps integration
- Courier and delivery staff management
- Shipment invoice generation
- Online payment integration
- Advanced analytics and reporting
- Multi-branch logistics operations

## ⚠️ Project Limitations

This version uses LocalStorage for authentication and data persistence. It is intended for educational purposes and demonstration.

Data is stored locally in the browser and is not shared across devices. Demo passwords are stored locally, so this implementation is not suitable for production authentication.

A secure backend with Firebase, Supabase, or another database service is recommended for a real-world deployment.

## 👨‍💻 Developer

**SwiftShip Logistics**

Developed as a React.js logistics startup web application project.

## 📄 License

This project is created for educational and portfolio purposes. You may customize and extend it for your own learning and development.

---

**SwiftShip — Delivering a better experience, one parcel at a time.** 🚚
