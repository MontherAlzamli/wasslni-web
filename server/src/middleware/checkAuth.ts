import { Response, Request, NextFunction } from 'express';
import * as dotenv from 'dotenv';
import { verifyToken } from '../utils';

dotenv.config();

const checkAuth = async (req: Request, res: Response, next: NextFunction) => {
  let token = req.cookies ? req.cookies.token : null;
  if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.slice(7);
  }
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const decoded: any = await verifyToken(token, process.env.PRIVATE_KEY);
  const { id, role } = decoded;
  req.userId = id;
  req.role = role;
  return next();
};

export default checkAuth;
