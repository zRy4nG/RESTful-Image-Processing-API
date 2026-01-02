import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const IMAGES_FILE_PATH = resolve(__dirname, '..', 'data', 'images.json');

class ImageStorage {
    constructor() {
        this.imagesFilePath = IMAGES_FILE_PATH;
        this.initStorage();
    }

    async initStorage() {
        try {
            await fs.access(this.imagesFilePath);
        } catch {
            await fs.mkdir(dirname(this.imagesFilePath), { recursive: true });
            await fs.writeFile(this.imagesFilePath, JSON.stringify([]));
        }
    }

    async readImages() {
        const data = await fs.readFile(this.imagesFilePath, 'utf8');
        return JSON.parse(data || '[]');
    }

    async writeImages(images) {
        await fs.writeFile(this.imagesFilePath, JSON.stringify(images, null, 2));
    }

    async saveImage(imageData) {
        const images = await this.readImages();
        images.push(imageData);
        await this.writeImages(images);
    }

    async findImage(filename) {
        const images = await this.readImages();
        return images.find(img => img.filename === filename);
    }
}

export default ImageStorage;