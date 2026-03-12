import { projectsApiClient } from "../api/projects";

export const deleteProjectAction = async (projectId: string): Promise<void> => {
  await projectsApiClient.deleteProject(projectId);
};
