# StyleHub - Premium E-Commerce Store

A modern, beautiful e-commerce website built with React, Vite, and Tailwind CSS.

## Features

✨ **Beautiful UI/UX**
- Modern gradient design with professional color schemes
- Smooth animations using Framer Motion
- Responsive layout (mobile, tablet, desktop)
- Clean and intuitive navigation

🛍️ **E-Commerce Features**
- Product catalog with real data from FakeStore API
- Favorites/Wishlist functionality
- Shopping cart (ready for integration)
- User authentication (Login/Signup)
- Settings dashboard

🎨 **Design & Animation**
- Tailwind CSS for styling
- Framer Motion for smooth animations
- Professional gradient backgrounds
- Interactive hover effects
- Icon library (Lucide React)

⚡ **Performance**
- Built with Vite for fast development
- Optimized bundle size
- Client-side routing with React Router
- API-ready architecture

## Project Structure

```
src/
├── components/
│   └── Layout.jsx          # Main layout with sidebar & navbar
├── pages/
│   ├── Home.jsx            # Hero & featured collections
│   ├── Clothes.jsx         # Product listing (API integrated)
│   ├── Favorites.jsx       # Wishlist page
│   ├── Settings.jsx        # User settings
│   ├── Login.jsx           # Login form
│   └── Signup.jsx          # Registration form
├── services/
│   └── (API service files go here)
├── context/
│   └── (State management files go here)
├── App.jsx                 # Main app component with routes
├── main.jsx                # Entry point
└── index.css               # Tailwind + custom styles
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## Technologies

- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Client-side routing
- **Lucide React** - Icons
- **Axios** - HTTP client (ready for API calls)
- **FakeStore API** - Mock product data

## Color Palette

- **Brand Blue**: `#3b5bef` - Primary color for CTAs and accents
- **Accent Orange**: `#f97316` - Secondary color for highlights
- **Slate**: Gray tones for text and backgrounds
- **Gradients**: Beautiful linear gradients for hero sections

## API Integration

The project is ready for API integration:

1. **Update product endpoints** in `src/pages/Clothes.jsx`
2. **Create service files** in `src/services/` for API calls
3. **Add authentication** using login/signup endpoints
4. **Implement cart** functionality with Context API

Currently uses FakeStore API for demo data.

## Customization

### Change Brand Colors
Edit `tailwind.config.js` in the `theme.colors` section

### Update Logo & Title
- Logo in [src/components/Layout.jsx](src/components/Layout.jsx#L18)
- Title in [index.html](index.html#L5)

### Add New Pages
1. Create new component in `src/pages/`
2. Add route in [src/App.jsx](src/App.jsx)
3. Add navigation item in [src/components/Layout.jsx](src/components/Layout.jsx#L15)

### Modify Typography
Update font settings in [src/index.css](src/index.css) and [tailwind.config.js](tailwind.config.js)

## Next Steps

1. **Connect Real API** - Replace FakeStore API with your backend
2. **Implement Cart Context** - Add shopping cart state management
3. **Add Payment Gateway** - Stripe, PayPal integration
4. **User Authentication** - Connect login/signup to your auth service
5. **Database Integration** - Connect to MongoDB, PostgreSQL, etc.
6. **Admin Dashboard** - Product management panel
7. **Review System** - Add product reviews and ratings

## Performance Tips

- Images are lazy-loaded (implement with next/image or similar)
- CSS is minified by Tailwind
- JavaScript is tree-shaken by Vite
- Consider adding service workers for PWA

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please reach out or create an issue in the repository.

---

**Happy coding!** 🚀 Build something amazing with StyleHub!
