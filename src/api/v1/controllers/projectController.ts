import { Request, Response, NextFunction } from "express";
import { projectService } from "../services/projectService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

const successResponse = (data: any, message?: string, count?: number) => {
    const response: any = {};
    if (message) response.message = message;
    if (count !== undefined) response.count = count;
    response.data = data;
    return response;
};

export const getAllProjects = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const projects = projectService.getAllProjects();
        res.status(HTTP_STATUS.OK).json(
            successResponse(projects, "Projects retrieved", projects.length)
        );
    }

    catch (error) {
        next(error);
    }
};

export const createProject = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, status } = req.body;

    if (!name || !status) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: "Name and status are required",
      });
      return;
    }

    const newProject = projectService.createProject(name, status);
    res.status(HTTP_STATUS.CREATED).json(
      successResponse(newProject, "Project created")
    );
  } catch (error) {
    next(error);
  }
};