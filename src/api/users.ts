import { Request, Response } from 'express';

export async function getUser(req: Request, res: Response) {
    try {
        const userId = req.params.id;
        res.status(200).json({ id: userId, name: "Alice", role: "admin" });
    } catch (error) {
        // Poor pattern: leaks raw database or system error details to client
        res.status(500).json({ message: error.message });
    }
}
