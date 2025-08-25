import express, { Request, Response } from 'express';
import HomeController from '../controllers/homeController';

const router = express.Router();

export const initWebRoutes = (app: express.Express) => {
    // Define routes on the router
    router.get('/', (req: Request, res: Response) => {
        console.log('Root route accessed');
        return res.send('Đàng Thị Thanh Hoa');
    });

    router.get('/home', HomeController.getHomePage);
    router.get('/crud', HomeController.getCRUD);
    router.post('/post-crud', HomeController.postCRUD);
    router.get('/get-crud', HomeController.getFindAllCrud);
    router.get('/edit-crud', HomeController.getEditCRUD);
    router.post('/put-crud', HomeController.putCRUD);
    router.get('/delete-crud', HomeController.deleteCRUD);

    app.use('/', router);

    console.log('Routes initialized successfully');
};
