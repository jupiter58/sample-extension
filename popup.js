// Popup script to display the top 3 most used colors

// Convert RGB string to hex color
function rgbToHex(rgb) {
    const match = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return rgb;
    
    const r = parseInt(match[1]);
    const g = parseInt(match[2]);
    const b = parseInt(match[3]);
    
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Get the top 3 colors from the current tab
async function displayTopColors() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        console.log('Active tab:', tab);
        if (!tab) {
            document.body.innerHTML = '<p>No active tab found.</p>';
            return;
        }
        
        chrome.tabs.sendMessage(tab.id, { action: 'getColors' }, (response) => {
            if (chrome.runtime.lastError) {
                console.error('Chrome error:', chrome.runtime.lastError);
                document.body.innerHTML = '<p>Unable to extract colors from this page. Try refreshing the page.</p>';
                return;
            }
            
            if (!response || !response.colors || Object.keys(response.colors).length === 0) {
                document.body.innerHTML = '<p>No colors found on this page.</p>';
                return;
            }
            
            // Sort colors by frequency and get top 3
            const sortedColors = Object.entries(response.colors)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3);
            
            // Clear the body and display colors
            const colorContainer = document.querySelector('#color-container');
            colorContainer.innerHTML = '';
            
            sortedColors.forEach(([color, count]) => {
                const hexColor = rgbToHex(color);
                const colorDiv = document.createElement('div');
                colorDiv.className = 'color-box';
                colorDiv.style.backgroundColor = color;
                colorDiv.title = `${hexColor} (appears ${count} times)`;
                
                const label = document.createElement('div');
                label.className = 'color-label';
                label.textContent = hexColor;
                
                colorDiv.appendChild(label);
                colorContainer.appendChild(colorDiv);
            });
        });
    } catch (error) {
        console.error('Error:', error);
        document.body.innerHTML = '<p>An error occurred. Check the console for details.</p>';
    }
}

// Load colors when popup opens
document.addEventListener('DOMContentLoaded', displayTopColors);
