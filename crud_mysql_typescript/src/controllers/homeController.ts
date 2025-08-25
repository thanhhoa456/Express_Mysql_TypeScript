import { Request, Response } from 'express';
import CRUDService from '../services/CRUDService';

export class HomeController {
    async getHomePage(req: Request, res: Response) {
        try {
            const data = await CRUDService.getAllUser();
            return res.render('crud.ejs', { data: JSON.stringify(data) });
        } catch (e: any) {
            console.error(e);
            res.status(500).send('Server error');
        }
    }

    async getCRUD(req: Request, res: Response) {
        return res.render('crud.ejs');
    }

    async postCRUD(req: Request, res: Response) {
        try {
            await CRUDService.createNewUser(req.body);
            return res.send('Post crud to server');
        } catch (e: any) {
            res.status(400).send(`Error: ${(e as Error).message}`);
        }
    }

    async getFindAllCrud(req: Request, res: Response) {
        try {
            const data = await CRUDService.getAllUser();
            return res.render('users/findAllUser.ejs', { datalist: data });
        } catch (e: any) {
            console.error(e);
            res.status(500).send('Server error');
        }
    }

    async getEditCRUD(req: Request, res: Response) {
        try {
            const userId = parseInt(req.query.id as string);
            const user = await CRUDService.getUserInfoById(userId);
            if (!user) {
                return res.status(404).send('User not found');
            }
            return res.render('users/updateUser.ejs', { data: user });
        } catch (e: any) {
            console.error(e);
            res.status(500).send('Server error');
        }
    }

    async putCRUD(req: Request, res: Response) {
        try {
            await CRUDService.updateUser({
                id: parseInt(req.body.id),
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                address: req.body.address
            });
            return res.redirect('/get-crud');
        } catch (e: any) {
            res.status(400).send(`Error: ${(e as Error).message}`);
        }
    }

    async deleteCRUD(req: Request, res: Response) {
        try {
            const userId = parseInt(req.query.id as string);
            await CRUDService.deleteUserById(userId);
            return res.send('Deleted!!!!!!!!!!!!!!!!!!');

        } catch (e: any) {
            res.status(400).send(`Error: ${(e as Error).message}`);
        }
    }
}

export default new HomeController();