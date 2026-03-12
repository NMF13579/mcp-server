import { BaseApiClient } from "./client";
import { Balancer } from "../types/balancer.type";
import { BalancerRule } from "../types/balancer-rule.type";
import { BalancerPreset } from "../types/balancer-preset.type";
import { CreateBalancerRequestDto } from "../types/dto/create-balancer-request.dto";
import { CreateBalancerResponseDto } from "../types/dto/create-balancer-response.dto";
import { GetBalancersResponseDto } from "../types/dto/get-balancers-response.dto";
import { CreateBalancerRuleRequestDto } from "../types/dto/create-balancer-rule-request.dto";
import { GetBalancerPresetsResponseDto } from "../types/dto/get-balancer-presets-response.dto";

export class BalancersApiClient extends BaseApiClient {
  async getBalancers(): Promise<Balancer[]> {
    const response = await this.get<GetBalancersResponseDto>("/api/v1/balancers");
    return response.balancers;
  }

  async createBalancer(params: CreateBalancerRequestDto): Promise<Balancer> {
    const response = await this.post<CreateBalancerResponseDto>("/api/v1/balancers", params);
    return response.balancer;
  }

  async deleteBalancer(balancerId: string): Promise<void> {
    await this.delete<void>(`/api/v1/balancers/${balancerId}`);
  }

  async createRule(balancerId: string, params: CreateBalancerRuleRequestDto): Promise<BalancerRule> {
    return await this.post<BalancerRule>(`/api/v1/balancers/${balancerId}/rules`, params);
  }

  async getPresets(): Promise<BalancerPreset[]> {
    const response = await this.get<GetBalancerPresetsResponseDto>("/api/v1/presets/balancers");
    return response.presets;
  }
}

export const balancersApiClient: BalancersApiClient = new BalancersApiClient();
