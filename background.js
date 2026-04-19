// Background service worker for the extension
// Can be used for handling notifications, persistent storage, or other background tasks

chrome.runtime.onInstalled.addListener(() => {
    console.log('Color Picker Extension installed successfully');
});
