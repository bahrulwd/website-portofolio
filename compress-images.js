import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compressImage = async (inputPath, outputPath, quality = 80) => {
  try {
    await sharp(inputPath)
      .resize(800, 600, { 
        fit: 'cover',
        position: 'center'
      })
      .jpeg({ 
        quality: quality,
        progressive: true 
      })
      .toFile(outputPath);
    
    const inputStats = fs.statSync(inputPath);
    const outputStats = fs.statSync(outputPath);
    
    console.log(`✅ Compressed: ${path.basename(inputPath)}`);
    console.log(`   Original: ${(inputStats.size / 1024 / 1024).toFixed(2)} MB`);
    console.log(`   Compressed: ${(outputStats.size / 1024).toFixed(2)} KB`);
    console.log(`   Reduction: ${((1 - outputStats.size / inputStats.size) * 100).toFixed(1)}%\n`);
    
  } catch (error) {
    console.error(`❌ Error compressing ${inputPath}:`, error.message);
  }
};

const main = async () => {
  const inputDir = path.join(__dirname, 'public/images/portofolio');
  const outputDir = path.join(__dirname, 'public/images/portofolio/compressed');
  
  // Create output directory if it doesn't exist
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Process all PNG files in the portfolio directory
  const files = fs.readdirSync(inputDir).filter(file => 
    file.toLowerCase().endsWith('.png') || file.toLowerCase().endsWith('.jpg')
  );
  
  console.log(`🔄 Compressing ${files.length} images...\n`);
  
  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, file.replace(/\.(png|jpg)$/i, '.jpg'));
    await compressImage(inputPath, outputPath);
  }
  
  console.log('🎉 All images compressed successfully!');
};

main();