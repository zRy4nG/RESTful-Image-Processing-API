import sharp from 'sharp';
import ImageStorage from './ImageStorage.js';

class ImageProcessor {
    constructor() {
        this.storage = new ImageStorage();
    }

    async processAndSave(infos) {
        const imageBuffer = Buffer.from(infos.image_base64, 'base64');
        
        const resizedBuffer = await sharp(imageBuffer)
            .resize(infos.width, infos.height)
            .toBuffer();

        const resizedBase64 = resizedBuffer.toString('base64');
        
        const newImage = {
            filename: infos.filename,
            mime_type: infos.mime_type,
            image_base64: resizedBase64
        };

        await this.storage.saveImage(newImage);
        return newImage;
    }

    async getImage(filename) {
        return await this.storage.findImage(filename);
    }
}

export default ImageProcessor;