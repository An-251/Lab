# Orchid Labs - React Application

A comprehensive React application showcasing a beautiful orchid collection with modern features and functionality. This project implements all requirements for Labs 1, 2, and 3.

## 🌺 Features

### Lab 1 - React Components
- ✅ **Orchid Collection**: Display of 16 orchids with complete information (id, image, name, origin, color, isSpecial, rating, isNatural, category, numberOfLike)
- ✅ **Container and Presentational Components**: Clean separation of concerns
- ✅ **Data Mapping**: Uses `map()` to render orchid list
- ✅ **Attractive UI**: Modern, responsive design with Bootstrap

### Lab 2 - React Hooks
- ✅ **Modal Functionality**: Quick view modal for orchid details
- ✅ **Theme Toggle**: Dark/Light mode for entire application
- ✅ **Custom Hooks**: 
  - Enhanced `useLocalStorage` with error handling and sync
  - `useFavoriteOrchids` for managing favorite orchids
  - `useOrchidHistory` for tracking viewed orchids

### Lab 3 - React Router
- ✅ **Routing System**: Navigation between pages
- ✅ **Detail Component**: Individual orchid pages with URL parameters
- ✅ **Contact Component**: Comprehensive contact page
- ✅ **Navigation**: Navbar with active link highlighting

## 🚀 Enhanced Features

### Advanced Functionality
- **Search & Filter**: Real-time search across multiple fields
- **Sorting**: Sort by name, rating, likes, or origin
- **Favorites System**: Add/remove orchids from favorites with localStorage persistence
- **View History**: Track recently viewed orchids
- **Responsive Design**: Works on all device sizes
- **Theme System**: Persistent dark/light mode preference
- **Loading States**: Smooth transitions and animations

### UI/UX Improvements
- **Modern Design**: Clean, modern interface with gradients and shadows
- **Smooth Animations**: CSS animations and transitions
- **Interactive Elements**: Hover effects and visual feedback
- **Accessibility**: Proper focus states and semantic HTML
- **Icons**: React Bootstrap Icons throughout the app

## 📁 Project Structure

```
src/
├── components/
│   ├── OrchidList.jsx        # Container component for orchid grid
│   ├── OrchidList.css        # Enhanced styling for orchid cards
│   ├── Orchids.jsx           # Main orchid collection component
│   ├── OrchidDetail.jsx      # Individual orchid detail page
│   └── Contact.jsx           # Contact form and information
├── context/
│   └── ThemeContext.jsx      # Theme management context
├── data/
│   └── ListOfOrchids.js      # Orchid data with all required fields
├── hooks/
│   └── useLocalStorage.js    # Custom hooks for localStorage and favorites
├── App.jsx                   # Main app with routing
├── main.jsx                  # App entry point
└── index.css                 # Global styles and theme system
```

## 🛠 Technologies Used

- **React 19.1.1**: Latest React with hooks
- **React Router DOM**: For navigation and routing
- **React Bootstrap**: UI components and responsive grid
- **Bootstrap Icons**: Modern icon library
- **Vite**: Fast development server and build tool
- **CSS3**: Modern styling with gradients, animations, and grid

## 📊 Data Structure

Each orchid includes all required fields:
```javascript
{
  Id: 1,
  name: 'Blue Vanda',
  rating: 5,
  isSpecial: true,
  isNatural: false,
  image: 'https://example.com/image.jpg',
  color: 'Blue',
  numberOfLike: 245,
  origin: 'Thailand',
  category: 'Vanda'
}
```

## 🎨 Theme System

The application includes a comprehensive theme system:
- **Light Theme**: Clean, bright interface
- **Dark Theme**: Easy on the eyes for low-light environments
- **Persistent Preference**: Theme choice saved in localStorage
- **Smooth Transitions**: Animated theme switching

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Perfect tablet experience
- **Desktop Enhanced**: Full desktop functionality
- **Flexible Grid**: Adapts from 1-4 columns based on screen size

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Lab1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🌐 Available Routes

- `/` - Home page with orchid collection
- `/contact` - Contact form and information
- `/orchid/:id` - Individual orchid detail page

## ⚡ Performance Features

- **Lazy Loading**: Efficient component loading
- **Memoization**: Optimized re-renders with useMemo
- **Local Storage**: Persistent user preferences
- **Optimized Images**: Responsive image loading
- **Minimal Bundle**: Efficient code splitting

## 🔮 Future Enhancements

- User authentication system
- Orchid care guides and tips
- Shopping cart functionality
- User reviews and ratings
- Admin panel for orchid management
- Advanced filtering options
- Social sharing features

## 👥 Contributors

Built with ❤️ for orchid enthusiasts

---

*This project demonstrates modern React development practices and showcases the beauty of orchids through elegant code and design.*
