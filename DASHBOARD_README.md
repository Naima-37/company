# Tech Maria Dashboard

A modern, responsive dashboard with sidebar navigation, header with notifications, and footer. Built with HTML, CSS, and JavaScript using Bootstrap 5 and Font Awesome icons.

## Features

### Sidebar
- **Logo and Company Name**: Tech Maria branding with logo
- **Navigation Tabs**:
  - Dashboard
  - Service
  - Related Service
  - Project Updates
  - Payment
  - Meeting
  - Help Desk
  - Setting
- **Logout Button**: Located at the bottom of sidebar

### Header (Navigation Bar)
- **Notifications**: 
  - Shows notification badge with count
  - Dropdown with latest 5 notifications
  - Different notification types (projects, payments, reviews, messages, system)
  - "View All Notifications" link
- **Light/Dark Theme Toggle**: 
  - Button to switch between light and dark themes
  - Theme preference saved in localStorage
- **Profile Dropdown**:
  - Profile image in circle
  - User information (Asawar Ahmad - Client)
  - Menu items: Settings, Change Password, Contact Us, Log out

### Footer
- **Copyright**: © 2024 Tech Maria. All rights reserved.
- **Client Information**: "This panel for Asawar Ahmad"

## Theme Colors
- **Primary Blue**: #007bff
- **Secondary Orange**: #fd7e14
- **Light Theme**: Clean white background
- **Dark Theme**: Dark background with proper contrast

## Interactive Features

### JavaScript Functionality
1. **Theme Toggle**: Switch between light and dark themes
2. **Sidebar Toggle**: Collapse/expand sidebar (responsive)
3. **Notification System**: 
   - Click to view notifications
   - Mark notifications as read
   - Update notification count
4. **Profile Dropdown**: 
   - Settings, password change, contact, logout options
5. **Navigation**: Active state management for sidebar items
6. **Responsive Design**: Mobile-friendly layout
7. **Animations**: Smooth transitions and hover effects
8. **Keyboard Shortcuts**:
   - Ctrl/Cmd + K: Toggle sidebar
   - Ctrl/Cmd + T: Toggle theme
   - Escape: Close dropdowns

### CSS Features
- **CSS Variables**: Consistent theming
- **Flexbox Layout**: Modern responsive design
- **Smooth Transitions**: All interactive elements have smooth animations
- **Custom Scrollbars**: Styled scrollbars for sidebar and notifications
- **Hover Effects**: Interactive feedback on all clickable elements
- **Box Shadows**: Depth and modern appearance
- **Gradient Backgrounds**: Beautiful visual effects

## File Structure
```
dashboard.html      - Main dashboard HTML file
dashboard.css       - Dashboard-specific styles
dashboard.js        - Dashboard JavaScript functionality
styles.css          - Global styles (updated with dashboard colors)
```

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile devices
- Progressive enhancement for older browsers

## Usage
1. Open `dashboard.html` in a web browser
2. Navigate using the sidebar tabs
3. Click notifications to view details
4. Use theme toggle for light/dark mode
5. Access profile options via the profile dropdown

## Customization
- Colors can be modified in CSS variables
- Add more navigation items in the sidebar
- Extend notification types
- Modify dashboard cards content
- Add more interactive features

## Dependencies
- Bootstrap 5.3.0
- Font Awesome 6.4.0
- Modern JavaScript (ES6+)

## License
© 2024 Tech Maria. All rights reserved. 