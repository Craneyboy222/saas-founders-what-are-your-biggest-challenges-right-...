import { NextApiRequest, NextApiResponse } from 'next';
import { getAdminDashboardData } from '../../utils/admin';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const data = getAdminDashboardData();
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve admin data' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}