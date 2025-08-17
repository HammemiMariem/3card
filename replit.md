# Product Gallery

## Overview

This is a modern, responsive product gallery web application built with vanilla HTML, CSS, and JavaScript. The application showcases products in an elegant card-based layout with interactive features including a dark/light theme toggle system. The design emphasizes user experience with smooth animations, accessibility features, and responsive design patterns. The gallery uses SVG placeholders for product images and implements a comprehensive theming system with CSS custom properties.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Pure Web Technologies**: Built using vanilla HTML5, CSS3, and ES6+ JavaScript without any frameworks or build tools
- **Component-Based CSS**: Modular CSS architecture using CSS custom properties (CSS variables) for consistent theming
- **Progressive Enhancement**: Core functionality works without JavaScript, with enhanced features layered on top

### Theme Management System
- **Dual Theme Support**: Light and dark theme implementation using CSS custom properties
- **System Preference Detection**: Automatic detection of user's system color scheme preference
- **Persistent Storage**: Theme preferences stored in localStorage for session persistence
- **Accessibility Integration**: Proper ARIA labels and semantic HTML for screen reader compatibility

### Styling Architecture
- **CSS Custom Properties**: Comprehensive theming system using CSS variables for colors, shadows, and transitions
- **Responsive Design**: Mobile-first approach with flexible grid layouts
- **Animation System**: Smooth transitions and hover effects using CSS transitions
- **Design Tokens**: Centralized color palette and spacing system for consistent visual design

### Component Structure
- **Card-Based Layout**: Product information displayed in interactive card components
- **SVG Graphics**: Scalable vector graphics for placeholder product images
- **Interactive Overlays**: Hover-activated content overlays with call-to-action buttons
- **Icon Integration**: Feather Icons library for consistent iconography

### JavaScript Architecture
- **Class-Based Organization**: Object-oriented approach with ThemeManager class for theme functionality
- **Event-Driven Design**: DOM event handling for user interactions
- **Error Handling**: Graceful degradation when localStorage is unavailable
- **Performance Optimization**: Efficient DOM manipulation and event binding

## External Dependencies

### Icon Library
- **Feather Icons**: CDN-hosted icon library (v4.29.0) for UI icons including theme toggle and shopping cart icons

### Fonts
- **System Font Stack**: Uses native system fonts (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto) for optimal performance and native appearance

### Browser APIs
- **localStorage**: For theme preference persistence
- **matchMedia**: For system color scheme detection
- **CSS Custom Properties**: For dynamic theming capabilities

### No Backend Dependencies
- Static frontend application with no server-side requirements
- No database or API integrations
- No authentication system
- No external data sources