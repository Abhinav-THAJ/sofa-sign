const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, 'public', 'images');

fs.readdir(dir, (err, files) => {
  if (err) throw err;
  let count = 0;
  const promises = files.map(file => {
    if (file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg')) {
      const inputPath = path.join(dir, file);
      const outputName = file.replace(/\.(png|jpe?g)$/, '.webp');
      const outputPath = path.join(dir, outputName);
      
      return sharp(inputPath)
        .webp({ quality: 80 })
        .toFile(outputPath)
        .then(() => {
          console.log(`Converted ${file} to WebP`);
          fs.unlinkSync(inputPath); // remove old file
          count++;
        })
        .catch(err => {
          console.error(`Failed to convert ${file}:`, err);
        });
    }
    return Promise.resolve();
  });

  Promise.all(promises).then(() => {
    console.log(`Successfully converted ${count} images to WebP.`);
  });
});
