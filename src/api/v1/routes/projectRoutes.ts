import express from "express";
import {getAllProjects, createProject} from "../controllers/projectController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const projectRoutes = express.Router();

projectRoutes.get("/", authenticate, getAllProjects);
projectRoutes.post("/", authenticate, isAuthorized({ hasRole: ["admin", "lead"]}), createProject);

export default projectRoutes;