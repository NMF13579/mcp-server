import { projectsApiClient } from "../api/projects";
import { Project } from "../types/project.type";

export const createProjectAction = async (
  name: string,
  description?: string
): Promise<Project> => {
  return await projectsApiClient.createProject({
    name,
    description,
  });
};
