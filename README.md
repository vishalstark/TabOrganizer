# Tab Organizer

A lightweight Chrome extension that automatically groups and organizes your browser tabs by domain, helping you maintain a cleaner and more manageable workspace.

## Features

- **Smart Grouping**: Organizes tabs by domain and first path segment (e.g., `google.com/maps` separate from `google.com/search`)
- **Two Organization Modes**:
  - **Rearrange Tabs**: Simply reorders tabs by domain while preserving their original order
  - **Rearrange & Group Tabs**: Reorders tabs AND creates visual tab groups with color-coded labels
- **Preserves Order**: Maintains the relative order of tabs within each domain group
- **Clean Interface**: Minimalist popup with easy-to-use buttons
- **No Data Collection**: Your browsing data stays private - no tracking, no analytics

## Installation

### From Chrome Web Store
*Coming soon...*

### Manual Installation (Developer Mode)

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **Load unpacked**
5. Select the folder containing the extension files

## Usage

1. Click the Tab Organizer icon in your Chrome toolbar
2. Choose your preferred organization method:
   - **Rearrange Tabs**: Reorganizes tabs without creating groups
   - **Rearrange & Group Tabs**: Reorganizes tabs and creates color-coded groups with labels

### How It Works

The extension groups tabs based on:
- **Full hostname**: Including subdomains (e.g., `maps.google.com` vs `www.google.com`)
- **First path segment**: Different sections of the same site (e.g., `/search` vs `/maps`)

**Example groupings:**
- `google.com/maps` → "Google" group
- `google.com/search` → "Google" group  
- `maps.google.com` → "Maps" group (different subdomain)
- `github.com/microsoft` → "Github" group
- `github.com/google` → "Github" group

## File Structure

```
TabOrganizer/
├── manifest.json       # Extension configuration
├── popup.html          # Extension popup interface
├── popup.js            # Tab organization logic
├── icon16.png          # 16x16 icon
├── icon48.png          # 48x48 icon
├── icon128.png         # 128x128 icon
└── README.md           # This file
```

## Permissions

This extension requires the following permissions:
- **tabs**: To read and reorganize tabs in your current window
- **tabGroups**: To create visual tab groups (only used when you click "Rearrange & Group Tabs")

## Privacy

Tab Organizer:
- Does NOT collect any user data
- Does NOT track your browsing history
- Does NOT send data to external servers
- Operates entirely locally in your browser

## Development

### Building from Source

No build process required! This is a pure JavaScript extension.

### Making Changes

1. Edit the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the Tab Organizer card
4. Test your changes

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

MIT License - feel free to use and modify as needed.

## Credits

Icons: <a href="https://www.flaticon.com/free-icons/tabs" title="tabs icons">Tabs icons created by Aligator - Flaticon</a>

## Support

If you encounter any issues or have suggestions, please open an issue on the GitHub repository.

## Changelog

### Version 1.0
- Initial release
- Smart tab grouping by domain and path
- Two organization modes (rearrange only / rearrange + group)
- Color-coded tab groups with short labels
- Clean, minimal interface