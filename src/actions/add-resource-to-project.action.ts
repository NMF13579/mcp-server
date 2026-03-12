import { projectsApiClient } from "../api/projects";

export const addResourceToProjectAction = async (
  projectId: string,
  resourceId: string,
  resourceType: string
): Promise<void> => {
  await projectsApiClient.addResource(projectId, {
    resource_id: resourceId,
    resource_type: resourceType,
  });
};
