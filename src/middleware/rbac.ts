import { Request, Response, NextFunction } from 'express';

const rolesPermissions = {
    'admin': ['read', 'write', 'delete'],
    'user': ['read', 'write'],
    'guest': ['read']
};

export const authorizeRole = (requiredPermission: string) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const userRole = req.user.role;
        if (!rolesPermissions[userRole] || !rolesPermissions[userRole].includes(requiredPermission)) {
            return res.status(403).send('Permission denied.');
        }
        next();
    };
};