import express from 'express';
import bodyParser from 'body-parser';
import ImageController from './controllers/ImageController.js';

class Server {
    constructor() {
        this.app = express();
        this.port = 3000;
        this.controller = new ImageController();
        this.setupMiddleware();
        this.setupRoutes();
    }

    setupMiddleware() {
        this.app.use(bodyParser.json({ limit: '50mb' }));
        this.app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
    }

    setupRoutes() {
        this.app.post('/api/setImage', (req, res) => this.controller.setImage(req, res));
        this.app.get('/api/image/:filename', (req, res) => this.controller.getImage(req, res));
        
        this.app.get('/', (req, res) => {
            res.json({
                Version: "1.0.0",
                developmentBy: "zRy4nG"
            });
        });
    }

    start() {
        this.app.listen(this.port, () => {
            console.log(`Servidor rodando em http://localhost:${this.port}`);
        });
    }
}

const server = new Server();
server.start();