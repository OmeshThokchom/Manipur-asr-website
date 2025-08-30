# Manipuri ASR Website

A modern web interface for Manipuri Automatic Speech Recognition (ASR) system.

## Features

- Real-time speech recognition for Manipuri language
- Support for Meitei Mayek script
- File upload and microphone recording capabilities
- Interactive particle background
- Responsive design
- Developer API integration examples

## Technology Stack

- HTML5
- CSS3 (with Tailwind CSS)
- JavaScript (ES6 Modules)
- Particles.js for background effects
- Web Audio API for recording

## Project Structure

```
.
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── audio-processor.js
│       ├── main.js
│       ├── particles.config.js
│       └── tailwind.config.js
├── index.html
├── .gitignore
└── README.md
```

## Getting Started

1. Clone the repository
2. Open `index.html` in a modern web browser
3. No build process required - it's a static website

## Development

The project uses ES6 modules, so you'll need to serve it through a web server during development. You can use any local development server, for example:

- Using Python:
  ```bash
  python3 -m http.server 8000
  ```
- Using Node.js live-server:
  ```bash
  npx live-server
  ```

## Browser Support

The website works best in modern browsers that support:
- ES6 Modules
- Web Audio API
- Backdrop Filter
- CSS Grid

## License

This project is licensed under the MIT License.
