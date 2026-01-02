import ImageProcessor from '../services/ImageProcessor.js';

class ImageController {
    constructor() {
        this.processor = new ImageProcessor();
    }

    async setImage(req, res) {
        try {
            const infos = req.body[0];

            if (!infos?.image_base64) {
                return res.status(400).json({ error: 'Campo image_base64 ausente!' });
            }

            await this.processor.processAndSave(infos);
            res.status(200).json({ message: 'Image saved successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Error processing image', details: error.message });
        }
    }

    async getImage(req, res) {
        try {
            const filename = req.params.filename;
            const image = await this.processor.getImage(filename);

            if (!image) {
                return res.status(404).json({ error: 'Image not found' });
            }

            const imageBuffer = Buffer.from(image.image_base64, 'base64');
            res.setHeader('Content-Type', image.mime_type);
            res.send(imageBuffer);
        } catch (error) {
            res.status(500).json({ error: 'Error retrieving image' });
        }
    }
}

export default ImageController;