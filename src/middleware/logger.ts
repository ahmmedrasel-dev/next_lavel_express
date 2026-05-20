import type { NextFunction, Request, Response } from "express";
import fs from "fs";

const logger = (req: Request, res: Response, next: NextFunction) => {
    console.log(`${req.method} ${req.url} ${new Date().toISOString()}`);
    const log = `${req.method} ${req.url} ${new Date().toISOString()}\n`;
    // You can write this log to a file or a logging service
    fs.appendFile('server.log', log, (err) => {
        if (err) {
            console.error('Failed to write log:', err);
        }
    });
    next();
};

export default logger;