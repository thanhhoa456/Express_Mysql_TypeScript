import express from 'express';

export const configViewEngine = (app: express.Express) => {
    app.use(express.static('./src/public'));
    app.set('view engine', 'ejs');
    app.set('views', './src/views');
};