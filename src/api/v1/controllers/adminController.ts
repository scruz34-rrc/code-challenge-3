import { Request, Response, NextFunction } from "express";
import { auth } from "../../../config/firebaseConfig";
import { HTTP_STATUS } from "../../../constants/httpConstants";

const successResponse = (data: any, message?: string) => {
  const response: any = { data };
  if (message) response.message = message;
  return response;
};

export const setCustomClaims = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const { uid, claims } = req.body;

    try {
        if (!uid || !claims) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "uid and claims are required."
            });
            return;
        }

        if (!claims.role || !["admin", "lead", "developer"].includes(claims.role)) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Invalid role. Must be admin, lead, or developer.",
            });
            return;
        }

        await auth.setCustomUserClaims(uid, claims);

        res.status(HTTP_STATUS.OK).json(
            successResponse(
                {},
                `Custome claims set for user: ${uid}. User must obtain a new token for changes to take effect.`
            )
        );
    }

    catch (error) {
        next(error);
    }
};