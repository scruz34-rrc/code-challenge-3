import { Project } from "../models/interfaces";

const projects: Project[] = [
    {
        id: 1,
        name: "Website Redesign",
        status: "active",
        createdAt: "2025-01-10T10:00:00.000Z"
    },
    {
        id: 2,
        name: "Mobile App v2",
        status: "planning",
        createdAt: "2025-01-08T10:00:00.000Z"
    },
    {
        id: 3,
        name: "API Migration",
        status: "active",
        createdAt: "2025-01-05T10:00:00.000Z"
    },
    {
        id: 4,
        name: "Security Audit",
        status: "completed",
        createdAt: "2025-01-03T10:00:00.000Z"
    }
];

export class ProjectService {
    getAllProjects(): Project[] {
        return [...projects];
    }

    createProject(name: string, status: string): Project {
        const newId = Math.max(...projects.map((p) => p.id), 0) + 1;
        const newProject: Project = {
            id: newId,
            name,
            status,
            createdAt: new Date().toISOString(),
        };
        projects.push(newProject);
        return newProject;
    }
}

export const projectService = new ProjectService();