# AI Jewelry Personalization - Mobile Demo

A React single-page application (SPA) that demonstrates AI-powered jewelry personalization using Google Gemini API. This mobile-optimized demo includes a product gallery mode, custom upload mode, and virtual try-on capabilities.

## Features

- **Two Operating Modes**:
  - **Gallery Mode**: Swipeable carousel with pre-loaded product images
  - **Custom Upload Mode**: Upload your own product images and font guides
- **Name Personalization**: 9-character validated input field
- **AI Prompt Editor**: Collapsible section with 3 prompt templates (Original, Optimized, Simple)
- **Full API Settings**: Complete control over Google Gemini API parameters
- **Two Generation Modes**:
  - **Fast Mode**: Single API call for quick results
  - **Quality Mode**: Multi-step generation with validation and automatic regeneration
- **Virtual Try-On**: Upload a photo to see how the personalized jewelry looks on you
- **Results Display**: View generated images with zoom/pan controls and usage statistics
- **Mobile-First Design**: Optimized for touch and mobile devices

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. Navigate to the project directory:
   ```bash
   cd "AI Preview - Mobile Demo"
   ```

2. Install dependencies (if needed):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:3000`

### Configuration - API Key Setup

**IMPORTANT:** This app requires a Google Gemini API key to function. No API key is included in the code.

**Option 1 - Via UI (Session Only):**
1. Open the app in your browser
2. Expand the "API Settings & Configuration" section
3. Enter your Google Gemini API key

> ⚠️ **Note:** The API key entered via UI is stored in memory only and will be lost when you refresh the page.

**Option 2 - Hardcode in Source (Persistent):**

Edit `src/utils/apiHandler.js` and replace the empty `apiKey` value:

```javascript
// Line 7-10 in src/utils/apiHandler.js
export const API_CONFIG = {
  apiKey: 'YOUR_GOOGLE_GEMINI_API_KEY_HERE',  // ← Replace with your key
  baseUrl: 'https://generativelanguage.googleapis.com/v1beta/models',
};
```

**Option 3 - Environment Variable (Recommended for Development):**

1. Create a `.env` file in the project root:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

2. Update `src/utils/apiHandler.js` to use the environment variable:
   ```javascript
   export const API_CONFIG = {
     apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
     baseUrl: 'https://generativelanguage.googleapis.com/v1beta/models',
   };
   ```

3. Add `.env` to your `.gitignore` to avoid committing secrets

## Project Structure

```
/AI Preview - Mobile Demo/
├── assets/                      # Static assets
│   ├── 1.png, 2.png, 3.png, 4.png  # Gallery product images
│   └── font-guide.png           # Default font guide (sent to AI)
├── src/
│   ├── components/              # React components
│   │   ├── Header.jsx           # App header with mode toggle
│   │   ├── ProductGallery.jsx   # Swipeable image carousel
│   │   ├── ProductInfo.jsx      # Product details display
│   │   ├── NameInput.jsx        # Name input with validation
│   │   ├── PromptEditor.jsx     # AI prompt editor with templates
│   │   ├── SettingsPanel.jsx    # API & generation settings
│   │   ├── ResultDisplay.jsx    # Generated image viewer
│   │   └── TryOnSection.jsx     # Virtual try-on feature
│   ├── pages/
│   │   └── CustomUploadPage.jsx # Custom upload mode page
│   ├── utils/
│   │   ├── apiHandler.js        # Google Gemini API integration
│   │   ├── defaultPrompt.js     # Prompt templates (Original, Optimized, Simple)
│   │   ├── overlayPrompt.js     # Virtual try-on prompt
│   │   ├── promptBuilder.js     # Prompt construction utilities
│   │   └── imageConverter.js    # Image to base64 conversion
│   ├── App.jsx                  # Main app (Gallery mode)
│   ├── Router.jsx               # React Router configuration
│   ├── App.css                  # Custom styles
│   └── main.jsx                 # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## How to Use

### Gallery Mode (Default)

1. **Select an Image**: Swipe through the product gallery to choose a jewelry image
2. **Enter a Name**: Type a name (max 9 characters)
3. **(Optional) Customize Prompt**: Expand "Edit AI Prompt" to select a template or edit
4. **(Optional) Configure Settings**: Expand "API Settings" to adjust parameters
5. **Generate**: Click "Generate Image"
6. **Try On**: Click "Try On Photo" to see it on yourself

### Custom Upload Mode

1. Toggle to "Custom" mode using the header switch
2. **Upload Product Image**: Your jewelry photo to customize
3. **Upload Font Guide**: Reference image for font styling
4. **Enter a Name**: Type the personalization text
5. **Generate**: Click "Generate Image"

## Technical Details

### Supported Models

| Model | Description |
|-------|-------------|
| `gemini-3-pro-image-preview` | Newest (Nov 2025), supports aspect ratio & image size |
| `gemini-2.5-flash-image` | Recommended, fast and reliable |
| `gemini-2.0-flash-exp` | Experimental option |

### Generation Modes

**Fast Mode (Single-Step)**:
- 1 API call
- ~10-15 seconds
- Lower cost (~$0.10-0.20)
- Direct image generation

**Quality Mode (Two-Step)**:
- 2-3 API calls
- ~20-30 seconds
- Higher cost (~$0.20-0.40)
- Includes validation against 5 criteria:
  1. Text Accuracy (spelling, no duplicates)
  2. Spacing & Layout
  3. Visual Quality (lighting, shadows)
  4. Element Count
  5. Style Consistency
- Automatic regeneration if validation fails

### Prompt Templates

| Template | Description |
|----------|-------------|
| **Original** | Detailed instructional style with step-by-step guidance |
| **Optimized** | Image editing focused, emphasizes preserving the reference image |
| **Simple** | Minimal instructions, lets the AI interpret naturally |

### Image Settings (Gemini 3+ only)

- **Aspect Ratios**: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9
- **Image Quality**: 1K (1024px), 2K (2048px), 4K (4096px)

### Virtual Try-On

The try-on feature uses AI to overlay the generated jewelry onto a user photo:
1. Takes the generated jewelry image
2. Takes your uploaded/captured photo
3. Uses AI to create a composite showing you wearing the jewelry
4. Supports zoom/pan for detailed viewing

### Cost Estimation

Based on Google Gemini pricing:
- Input: $0.075 per 1M tokens
- Output (text): $0.30 per 1M tokens
- Output (image): $30.00 per 1M tokens

## Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^7.9.6",
  "react-bootstrap": "^2.10.2",
  "bootstrap": "^5.3.3",
  "bootstrap-icons": "^1.13.1",
  "react-zoom-pan-pinch": "^3.7.0"
}
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | `App.jsx` | Gallery mode with pre-loaded images |
| `/custom` | `CustomUploadPage.jsx` | Custom upload mode |

### Key Files to Modify

- **Prompts**: `src/utils/defaultPrompt.js` - Edit AI instruction templates
- **API Config**: `src/utils/apiHandler.js` - Modify API settings, pricing
- **Try-On Prompt**: `src/utils/overlayPrompt.js` - Customize try-on behavior
- **Gallery Images**: Add/replace files in `assets/` folder

## Mobile Optimization

- Touch-friendly controls (minimum 44px touch targets)
- Swipeable carousel with smooth transitions
- Responsive layout (mobile-first design)
- Prevents iOS zoom on input focus (font-size: 16px)
- Pinch-to-zoom on result images
- Camera capture support for try-on photos

## Security Notes

- **Never commit your API key to version control**
- For production deployments:
  - Use environment variables
  - Implement rate limiting
  - Add user authentication
  - Consider a backend proxy for API calls

## Troubleshooting

### "Invalid API Key" Error
- Verify your API key is correct
- Ensure the API key has Gemini API access enabled
- Check for extra spaces in the key

### "Failed to Fetch" Error
- Check your internet connection
- Verify the API endpoint is accessible
- Check browser console for CORS errors

### Images Not Loading
- Ensure all images exist in `/assets` folder
- Check file names match exactly (1.png, 2.png, etc.)
- Verify Vite is serving static assets correctly

### Generation Takes Too Long
- Try Fast Mode instead of Quality Mode
- Check your internet connection speed
- Reduce maxOutputTokens in settings

### Quality Mode Always Rejects
- The validation is strict by design
- Try adjusting the prompt template
- Check if the model supports the requested image size

## License

This is a demo application created for educational and demonstration purposes.

## Acknowledgments

- Based on the Chrome extension logic from TG-AI product image extension
- Powered by Google Gemini AI
- UI components from React Bootstrap
- Zoom/pan functionality from react-zoom-pan-pinch
