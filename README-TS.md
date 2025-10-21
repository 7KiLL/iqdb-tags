# IQDB Tags - TypeScript Rewrite

Modern TypeScript rewrite of the IQDB Tags userscript with Vite development environment.

## Features

✅ **Fully rewritten in TypeScript** - Type-safe codebase with modern JavaScript features
✅ **Modular architecture** - Clean separation of concerns with proper encapsulation
✅ **Vite development server** - Fast hot-reload development experience
✅ **SCSS styling** - Modern CSS with SASS preprocessing
✅ **No external dependencies** - Uses native Clipboard API instead of clipboard.js

## Project Structure

```
src/
├── types/          # TypeScript type definitions
├── utils/          # Utility functions
│   ├── string.ts   # String manipulation
│   ├── storage.ts  # LocalStorage helpers
│   ├── clipboard.ts # Clipboard API wrapper
│   ├── dom.ts      # DOM utilities
│   ├── iqdb.ts     # IQDB search functionality
│   └── tags.ts     # Tag extraction logic
├── boards/         # Board adapter classes
│   ├── BaseBoard.ts # Abstract base class
│   ├── Konachan.ts
│   ├── Yandere.ts
│   ├── Danbooru.ts
│   ├── Gelbooru.ts
│   ├── ShuuShuu.ts
│   ├── Sankaku.ts
│   ├── AnimePictures.ts
│   ├── MangaDrawing.ts
│   ├── Zerochan.ts
│   └── index.ts    # Board registry
├── ui/             # UI components
│   ├── components.ts # UI builders
│   └── settings.ts   # Settings management
├── styles/         # Stylesheets
│   ├── iqdb.scss   # Board-specific styles
│   └── main.scss   # Main styles entry
└── main.ts         # Application entry point
```

## Development

### Prerequisites

- Node.js 18+ and npm

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Mode

When you run `npm run dev`, the application starts in development mode with:

- A board selector UI to test different imageboards
- Hot module replacement for instant updates
- Mock DOM containers for each board

Simply click on a board button to test its functionality.

## Key Improvements

### 1. Type Safety
- Full TypeScript coverage
- Strongly typed interfaces for all components
- Type-safe DOM queries and event handlers

### 2. Modular Design
- **BaseBoard** abstract class for common functionality
- Individual board classes that extend BaseBoard
- Utility modules for specific concerns
- Clear separation of UI and business logic

### 3. Modern JavaScript
- ES2020+ features (async/await, optional chaining, nullish coalescing)
- Native Clipboard API instead of external library
- Modern DOM APIs

### 4. Build System
- Vite for fast development and optimized production builds
- SCSS preprocessing with modern syntax
- Tree-shaking for smaller bundle sizes

### 5. Code Quality
- No prototype pollution (removed String.prototype.clearHash)
- No global variables
- Proper error handling
- Consistent code style

## Supported Boards

1. [Konachan](http://konachan.com) - beta
2. [Yande.re](http://yande.re) - beta
3. [Danbooru](http://danbooru.donmai.us) - beta
4. [Gelbooru](http://gelbooru.com) - beta
5. [E-ShuuShuu](http://e-shuushuu.net) - beta
6. [Sankaku](https://chan.sankakucomplex.com) - beta
7. [Zerochan](http://www.zerochan.net/) - alpha
8. [Anime Pictures](https://anime-pictures.net/) - alpha
9. [Manga Drawing](http://mangadrawing.net/) - alpha

## Usage

The script automatically detects which imageboard you're on and injects the appropriate UI:

- **Tags button** - Copy formatted hashtags to clipboard
- **Image button** - Copy image URL to clipboard
- **IQDB button** - Search image on IQDB
- **Settings** - Configure which tags to include and formatting options

### Settings Options

- **Characters** - Include character tags
- **Artist** - Include artist tags
- **Separator** - String to separate tags (default: ` | `)
- **Postfix** - String to append after each tag

Settings are persisted in localStorage.

## Migration from Original

The TypeScript version maintains feature parity with the original userscript while providing:

- Better maintainability through modular code
- Type safety to catch bugs at compile time
- Modern development workflow with HMR
- Easier testing and debugging

## Building for Userscript

To create a userscript from the built files:

```bash
npm run build
```

The production build will be in the `dist/` directory. You can take the JavaScript bundle and wrap it with the appropriate userscript metadata headers.

## License

See LICENSE file.
