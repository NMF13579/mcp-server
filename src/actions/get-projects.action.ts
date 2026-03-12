import { projectsApiClient } from "../api/projects";

export const getProjectsAction = async () => {
  return await projectsApiClient.getProjects();
};
