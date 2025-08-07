import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/mongodb';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const { db } = await connectToDatabase();

  switch (method) {
    case 'POST':
      const { email, password } = req.body;
      const user = await db.collection('users').findOne({ email });
      if (user && bcrypt.compareSync(password, user.passwordHash)) {
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({ token });
      } else {
        res.status(401).json({ message: 'Invalid email or password' });
      }
      break;
    default:
      res.setHeader('Allow', ['POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
