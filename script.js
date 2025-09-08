document.addEventListener('DOMContentLoaded', function() {
    const promptInput = document.getElementById('promptInput');
    const generateButton = document.getElementById('generateButton');
    const apiKeyInput = document.getElementById('apiKeyInput');
    const connectButton = document.getElementById('connectButton');
    const disconnectButton = document.getElementById('disconnectButton');
    const toggleApiKey = document.getElementById('toggleApiKey');
    const apiStatus = document.getElementById('apiStatus');
    const apiStatusText = document.getElementById('apiStatusText');
    const imagePreview = document.getElementById('imagePreview');
    const downloadButton = document.getElementById('downloadButton');
    const examplePrompts = document.querySelectorAll('.example-prompt');
    const qualityOptions = document.querySelectorAll('.quality-option');
    
    let apiKey = '';
    let generatedImageData = null;
    let selectedQuality = 'standard';
    
    // Quality selection
    qualityOptions.forEach(option => {
        option.addEventListener('click', function() {
            qualityOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            selectedQuality = this.getAttribute('data-quality');
        });
    });
    
    // Connect to OpenAI API
    connectButton.addEventListener('click', function() {
        apiKey = apiKeyInput.value.trim();
        
        if (!apiKey) {
            showError("Please enter a valid OpenAI API key");
            return;
        }
        
        if (!apiKey.startsWith('sk-')) {
            showError("API key should start with 'sk-'");
            return;
        }
        
        // Test the API key with a simple request
        connectButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testing Connection...';
        
        fetch('https://api.openai.com/v1/models', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${apiKey}`
            }
        })
        .then(response => {
            if (response.ok) {
                // API key is valid
                apiStatus.textContent = "API Connected";
                apiStatusText.textContent = "API Connected";
                apiStatusText.innerHTML = '<i class="fas fa-check-circle" style="color: var(--success);"></i> API Connected';
                
                // Enable prompt input and generate button
                promptInput.disabled = false;
                generateButton.disabled = false;
                
                // Show disconnect button
                disconnectButton.style.display = 'block';
                connectButton.style.display = 'none';
                
                // Clear API key input for security
                apiKeyInput.value = '';
                apiKeyInput.disabled = true;
            } else {
                throw new Error(`API error: ${response.status}`);
            }
        })
        .catch(error => {
            showError("Failed to connect to OpenAI API. Please check your API key.");
            console.error("API connection error:", error);
        })
        .finally(() => {
            connectButton.innerHTML = '<i class="fas fa-plug"></i> Connect to OpenAI';
        });
    });
    
    // Disconnect from OpenAI API
    disconnectButton.addEventListener('click', function() {
        // Clear API key
        apiKey = '';
        
        // Reset UI
        apiStatus.textContent = "API Not Connected";
        apiStatusText.textContent = "API Not Connected";
        apiStatusText.innerHTML = '<i class="fas fa-times-circle" style="color: var(--danger);"></i> API Not Connected';
        
        // Disable prompt input and generate button
        promptInput.disabled = true;
        generateButton.disabled = true;
        
        // Show connect button
        disconnectButton.style.display = 'none';
        connectButton.style.display = 'block';
        
        // Enable API key input
        apiKeyInput.disabled = false;
        apiKeyInput.value = '';
        
        // Clear generated image
        imagePreview.innerHTML = `
            <div class="image-placeholder">
                <i class="fas fa-image"></i>
                <p>Your generated image will appear here</p>
            </div>
        `;
        downloadButton.style.display = 'none';
        generatedImageData = null;
    });
    
    // Toggle API key visibility
    toggleApiKey.addEventListener('click', function() {
        if (apiKeyInput.type === 'password') {
            apiKeyInput.type = 'text';
            toggleApiKey.innerHTML = '<i class="fas fa-eye-slash"></i>';
        } else {
            apiKeyInput.type = 'password';
            toggleApiKey.innerHTML = '<i class="fas fa-eye"></i>';
        }
    });
    
    // Generate image
    generateButton.addEventListener('click', function() {
        const prompt = promptInput.value.trim();
        
        if (!prompt) {
            showError("Please enter a prompt describing the image you want to generate");
            return;
        }
        
        generateButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        generateButton.disabled = true;
        
        // Show loading state
        imagePreview.innerHTML = `
            <div class="loading-indicator">
                <div class="loading-spinner"></div>
                <p>Generating your image... This may take a few seconds</p>
            </div>
        `;
        
        // Call OpenAI API to generate image
        fetch('https://api.openai.com/v1/images/generations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "dall-e-3",
                prompt: prompt,
                n: 1,
                size: "1024x1024",
                quality: selectedQuality,
                response_format: "b64_json"
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`API error: ${response.status} ${response.statusText}`);
            }
            return response.json();
        })
        .then(data => {
            // Display the generated image
            generatedImageData = data.data[0].b64_json;
            imagePreview.innerHTML = `<img src="data:image/png;base64,${generatedImageData}" alt="Generated image">`;
            
            // Show download button
            downloadButton.style.display = 'block';
        })
        .catch(error => {
            console.error("Image generation error:", error);
            showError("Failed to generate image. Please check your prompt and try again.");
            imagePreview.innerHTML = `
                <div class="image-placeholder">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>Failed to generate image. Please try again.</p>
                </div>
            `;
        })
        .finally(() => {
            generateButton.innerHTML = '<i class="fas fa-magic"></i> Generate Image';
            generateButton.disabled = false;
        });
    });
    
    // Download image
    downloadButton.addEventListener('click', function() {
        if (!generatedImageData) return;
        
        const link = document.createElement('a');
        link.href = `data:image/png;base64,${generatedImageData}`;
        link.download = 'ai-generated-image.png';
        link.click();
    });
    
    // Example prompts
    examplePrompts.forEach(prompt => {
        prompt.addEventListener('click', function() {
            promptInput.value = this.getAttribute('data-prompt');
        });
    });
    
    // Show error message
    function showError(message) {
        // Remove any existing error message
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        
        document.getElementById('apiConfig').appendChild(errorDiv);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }
    
    // Clear any potentially stored API keys on page load
    window.addEventListener('load', function() {
        // Ensure no API keys are stored
        if (localStorage.getItem('openaiApiKey')) {
            localStorage.removeItem('openaiApiKey');
        }
        
        // Clear any session storage as well
        if (sessionStorage.getItem('openaiApiKey')) {
            sessionStorage.removeItem('openaiApiKey');
        }
    });
    
    // Warn user before leaving the page
    window.addEventListener('beforeunload', function(e) {
        if (apiKey) {
            const message = 'Your API key will be cleared when you leave this page.';
            e.returnValue = message;
            return message;
        }
    });
});