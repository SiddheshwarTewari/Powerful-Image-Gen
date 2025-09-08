# NeuroImagin - AI Image Generator

A sleek, futuristic AI-powered image generator that uses OpenAI's DALL-E 3 to create stunning visuals from text descriptions. This project demonstrates advanced skills in AI integration, web development, and modern UI/UX design.

## 🌟 Features

- **AI-Powered Image Generation**: Utilizes OpenAI's DALL-E 3 model for high-quality image creation
- **Quality Options**: Choose between Standard and High Quality image generation
- **Cyberpunk Aesthetic**: Futuristic design with animated cyberpunk elements
- **Secure API Handling**: API keys are never stored or persisted
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Example Prompts**: Quick-start with curated example prompts
- **Image Download**: Easy download functionality for generated images

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **AI Integration**: OpenAI DALL-E 3 API
- **Styling**: Custom CSS with CSS Variables and Animations
- **Icons**: Font Awesome
- **Deployment**: GitHub Pages compatible

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- An OpenAI API key (get one at [OpenAI Platform](https://platform.openai.com/))

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Alternatively, deploy to GitHub Pages:
   - Create a new repository
   - Upload all three files (index.html, style.css, script.js)
   - Enable GitHub Pages in repository settings

### Usage

1. Open the application in your browser
2. Enter your OpenAI API key in the configuration panel
3. Click "Connect to OpenAI" to authenticate
4. Type a description of the image you want to generate
5. Select image quality (Standard or HD)
6. Click "Generate Image" to create your artwork
7. Download your image using the download button

## 📁 Project Structure

```
neuroimagin/
├── index.html          # Main HTML file
├── style.css           # Styles and animations
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🔧 API Integration

This application integrates with OpenAI's DALL-E 3 API:

```javascript
// API Request Structure
{
  model: "dall-e-3",
  prompt: "user-provided description",
  n: 1,
  size: "1024x1024",
  quality: "standard" || "hd",
  response_format: "b64_json"
}
```

## 🔒 Security Notes

- API keys are never stored in localStorage, sessionStorage, or cookies
- All API communication is done via HTTPS
- Keys are only kept in memory during the current session
- The application includes security warnings about API key usage

## 🌐 Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome  | 60+     | ✅ Full |
| Firefox | 55+     | ✅ Full |
| Safari  | 12+     | ✅ Full |
| Edge    | 79+     | ✅ Full |

## 📊 Performance Features

- Lazy loading of images
- Optimized CSS animations
- Efficient API call handling
- Responsive design patterns

## 🚀 Deployment

### GitHub Pages Deployment

1. Create a new repository on GitHub
2. Upload all project files
3. Go to Repository Settings → Pages
4. Select "Deploy from main branch"
5. Your site will be available at `https://username.github.io/repository-name`

### Alternative Deployment Options

- **Netlify**: Drag and drop the folder to deploy
- **Vercel**: Connect your GitHub repository for automatic deployments
- **Traditional Web Hosting**: Upload files to any web server

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🏆 Skills Demonstrated

This project showcases proficiency in:

- **AI/ML Integration**: OpenAI API implementation
- **Generative AI**: DALL-E 3 model usage
- **Web Development**: Modern HTML5, CSS3, and JavaScript
- **UI/UX Design**: Cyberpunk aesthetic with responsive design
- **Security**: Secure API key handling practices
- **ML Ops**: API integration and model configuration
