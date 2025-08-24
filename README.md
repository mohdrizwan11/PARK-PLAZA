# Park Plaza – Modern Parking Finder (Frontend Only)

A beautiful, responsive React app to search, compare, and visualize the best parking spots in your city. Inspired by top parking platforms and UI/UX from Behance and ParkWhiz.

## Features
- Hero section with search bar and call-to-action
- Real-time, location-based search for parking spots
- Interactive Google Maps with dynamic markers
- Parking spot cards with all details (name, address, price, features, rating)
- Filter and sort by city, area, or name
- Responsive, mobile-first design (Tailwind CSS)
- Testimonials and clear value proposition
- No backend required – all data is static JSON

## Tech Stack
- React (functional components, hooks)
- Tailwind CSS
- Google Maps JavaScript API
- Environment variables for API keys

## Getting Started
1. Clone this repo
2. Run `npm install`
3. Add your Google Maps API key to a `.env` file:
	```
	REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here
	```
4. Run `npm start`
5. Open [http://localhost:3000](http://localhost:3000)

## Folder Structure
```
park-plaza/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── images/           # All images and icons
│   ├── components/           # Navbar, Footer, MapView, ParkingCard, etc.
│   ├── data/                 # parkingSpots.json (with lat/lng)
│   ├── pages/                # Home, About, Contact, etc.
│   ├── styles/               # Tailwind CSS
│   ├── App.jsx               # Main app, routes
│   └── index.js              # Entrypoint
├── tailwind.config.js
├── package.json
├── .env                      # (not committed)
└── README.md
```

## Contributing
This is a frontend-only demo. **We welcome contributors!**
- If you want to add a backend (Node.js, Express, Firebase, etc.), please open an issue or PR.
- Designers: Suggest UI/UX improvements or new features.
- Developers: Help with bug fixes, new components, or API integrations.

**Open to all suggestions and improvements!**

## License
MIT