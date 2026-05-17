const fs = require('fs');
const path = require('path');

// Image paths from Gemini brain directory
const images = {
  'heart.png': 'C:\\Users\\miift\\.gemini\\antigravity\\brain\\6d72c82f-46da-4fcb-9cc7-a453b0957c8b\\heart_3d_medical_1777829178772.png',
  'brain.png': 'C:\\Users\\miift\\.gemini\\antigravity\\brain\\6d72c82f-46da-4fcb-9cc7-a453b0957c8b\\brain_3d_medical_1777829343027.png',
  'lungs.png': 'C:\\Users\\miift\\.gemini\\antigravity\\brain\\6d72c82f-46da-4fcb-9cc7-a453b0957c8b\\lungs_3d_medical_1777829359172.png'
};

const publicDir = path.join(__dirname, 'public');

// Create public directory if it doesn't exist
if (!fs.existsSync(publicDir)){
    fs.mkdirSync(publicDir);
}

// Copy each image
for (const [filename, sourcePath] of Object.entries(images)) {
  const destPath = path.join(publicDir, filename);
  try {
    if (fs.existsSync(sourcePath)) {
      fs.copyFileSync(sourcePath, destPath);
      console.log(`Successfully copied ${filename} to public/`);
    } else {
      console.log(`Could not find ${sourcePath}`);
    }
  } catch (error) {
    console.error(`Error copying ${filename}:`, error);
  }
}
console.log('All done! You can close this terminal.');
