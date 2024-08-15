
import { NextApiRequest, NextApiResponse } from 'next';
import { TicketModel as Model } from '@/Models/MongoDB';
import { MongoAdepter } from '@/adapter/MongoDB';
import NextCors from 'nextjs-cors';
import runMiddleware from '@/lib/middleware';
import { authToken } from '@/Controllers/Auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {

    const mongoAdepter = new MongoAdepter();
    let conn = mongoAdepter.conn();


    await NextCors(req, res, {
        // Options
        methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
        origin: '*',
        optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
    });
    runMiddleware(req, res, authToken)

    switch (req.method) {
        case 'POST': // Get by ID (optional if needed)
            try {
                const {
                    filter,
                    project,
                    populatePath,
                    populateSelect,
                    skip,
                    pageSize,
                    sort } = req.body
                const stream = await conn?.model(Model.modelName, Model.schema)
                    .find(filter, project)
                    .populate(populatePath, populateSelect)
                    .skip(skip)
                    .limit(pageSize)
                    .sort(sort)
                    .exec();
                mongoAdepter.disconnect()
                if (!stream) {
                    return res.status(404).json({ message: 'Ticket not found' });
                }
                res.status(200).json(stream);

            } catch (error: any) {
                res.status(500).json({ message: error.message });
            }
            break;




        default:
            res.status(405).json({ message: 'Method not allowed' });
            break;
    }
}
