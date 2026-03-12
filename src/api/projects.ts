import { BaseApiClient } from "./client";
import { Project } from "../types/project.type";
import { CreateProjectRequestDto } from "../types/dto/create-project-request.dto";
import { CreateProjectResponseDto } from "../types/dto/create-project-response.dto";
import { GetProjectsResponseDto } from "../types/dto/get-projects-response.dto";
import { AddResourceToProjectRequestDto } from "../types/dto/add-resource-to-project-request.dto";

/**
 * API клиент для работы с проектами Timeweb Cloud
 */
export class ProjectsApiClient extends BaseApiClient {
  /**
   * Получить список проектов пользователя
   */
  async getProjects(): Promise<Project[]> {
    const response = await this.get<GetProjectsResponseDto>("/api/v1/projects");
    return response.projects;
  }

  /**
   * Получить информацию о проекте по ID
   */
  async getProject(projectId: string): Promise<Project> {
    return await this.get<Project>(`/api/v1/projects/${projectId}`);
  }

  /**
   * Создать новый проект
   */
  async createProject(params: CreateProjectRequestDto): Promise<Project> {
    const response = await this.post<CreateProjectResponseDto>(
      "/api/v1/projects",
      params
    );
    return response.project;
  }

  /**
   * Удалить проект по ID
   */
  async deleteProject(projectId: string): Promise<void> {
    await this.delete<void>(`/api/v1/projects/${projectId}`);
  }

  /**
   * Добавить ресурс в проект
   */
  async addResource(
    projectId: string,
    params: AddResourceToProjectRequestDto
  ): Promise<void> {
    await this.post<void>(`/api/v1/projects/${projectId}/resources`, params);
  }
}

export const projectsApiClient: ProjectsApiClient = new ProjectsApiClient();
