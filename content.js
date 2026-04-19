// Content script that runs on every page to extract color data
function extractColors() {
    const colorMap = {};
    const elements = document.querySelectorAll('*');
    
    elements.forEach(element => {
        try {
            const bgColor = window.getComputedStyle(element).backgroundColor;
            const textColor = window.getComputedStyle(element).color;
            
            // Only count valid RGB/RGBA colors
            if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
                colorMap[bgColor] = (colorMap[bgColor] || 0) + 1;
            }
            if (textColor && textColor !== 'rgba(0, 0, 0, 0)') {
                colorMap[textColor] = (colorMap[textColor] || 0) + 1;
            }
        } catch (e) {
            // Skip elements that cause errors
        }
    });
    
    console.log('Colors extracted:', colorMap);
    return colorMap;
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    try {
        if (request.action === 'getColors') {
            const colors = extractColors();
            sendResponse({ colors: colors, success: true });
        }
    } catch (error) {
        console.error('Error in content script:', error);
        sendResponse({ colors: {}, success: false, error: error.message });
    }
});
