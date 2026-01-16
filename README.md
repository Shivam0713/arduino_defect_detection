# Arduino Uno Component Fault Detection Frontend

A modern, professional React-based frontend for an AI-powered Arduino Uno component fault detection system using computer vision.

## Features

- Image Upload Mode: Drag and drop interface
- Live Camera Mode: Real-time detection using browser webcam
- Detection Results: Visual display of detected components
- Model Information: ML model specifications
- Responsive Design: Desktop, tablet, and mobile optimized
- Toast Notifications: User-friendly feedback
- Accessibility: WCAG-compliant components

## Tech Stack

- Frontend Framework: React 18 (functional components)
- Styling: Tailwind CSS
- Build Tool: Vite
- Animation: Framer Motion (optional)

## Project Structure

src/
- components/Header.jsx - Navigation header
- components/Hero.jsx - Hero section with CTAs
- components/DetectionModes.jsx - Tab-based mode switcher
- components/UploadMode.jsx - Image upload component
- components/LiveCameraMode.jsx - Webcam capture
- components/Results.jsx - Detection results display
- components/ModelPanel.jsx - ML model information
- components/Footer.jsx - Footer with credits
- components/Toast.jsx - Toast notifications
- App.jsx - Main app component
- main.jsx - React entry point
- index.css - Global styles

## Getting Started

### Installation

1. Install dependencies:
   npm install

2. Create environment file:
   cp .env.example .env

3. Start development server:
   npm run dev

App will open at http://localhost:3000

### Build for Production

npm run build
npm run preview

## API Integration

Backend endpoint: POST /api/detect

Request format:
- image: base64 or multipart

Response format:
- success: boolean
- components: array of detected components
- annotated_image: base64 image

Look for TODO: backend comments in UploadMode.jsx and LiveCameraMode.jsx

## Features

1. Header Navigation - Project title and responsive nav
2. Hero Section - Description and CTA buttons
3. Upload Mode - Drag and drop with preview
4. Live Camera Mode - Webcam access with status
5. Results Display - Component list with badges
6. Model Panel - Architecture and metrics
7. Toast Notifications - Auto-dismiss messages
8. Footer - Credits and links

## Customization

Edit tailwind.config.cjs to change colors:
- primary: '#0f172a'
- secondary: '#1e293b'
- accent: '#3b82f6'

Update ModelPanel.jsx for model specifications.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14.5+

## Accessibility

- Semantic HTML structure
- ARIA labels
- Keyboard navigation
- High contrast colors

## Performance

- Image lazy loading
- Optimized CSS with Tailwind
- Bundle size: ~150KB gzipped
- Fast dev server with Vite

## Troubleshooting

Camera Not Working:
- Check browser permissions
- Use HTTPS or localhost
- Modern browser required
- Check if camera is in use

Image Upload Issues:
- File size < 10MB
- Supported: JPG, PNG
- Check browser console

Backend Connection Failed:
- Verify API server running
- Check VITE_API_URL in .env
- CORS headers configured
- Check DevTools network tab

## Future Enhancements

- Batch processing
- Result history
- Real-time live annotations
- PDF export
- Dark theme toggle
- Multi-language support
- Mobile app (React Native)

## Development

Adding Components:
1. Create .jsx in src/components/
2. Use functional components + hooks
3. Style with Tailwind
4. Add backend comments

State Management:
Currently React hooks. Future: Redux, Zustand, Context API

Testing:
npm install --save-dev @testing-library/react jest

## License

Internship Project - IIT ISM Dhanbad (2025-2026)

## Credits

Developed by: Shivam Kumar
Institution: IIT ISM Dhanbad
Year: 2025-2026

For questions: Contact your institution
