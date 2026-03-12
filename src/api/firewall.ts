import { BaseApiClient } from "./client";
import { FirewallGroup } from "../types/firewall-group.type";
import { FirewallRule } from "../types/firewall-rule.type";
import { CreateFirewallGroupRequestDto } from "../types/dto/create-firewall-group-request.dto";
import { CreateFirewallGroupResponseDto } from "../types/dto/create-firewall-group-response.dto";
import { GetFirewallGroupsResponseDto } from "../types/dto/get-firewall-groups-response.dto";
import { CreateFirewallRuleRequestDto } from "../types/dto/create-firewall-rule-request.dto";
import { AddResourceToFirewallRequestDto } from "../types/dto/add-resource-to-firewall-request.dto";

export class FirewallApiClient extends BaseApiClient {
  async getGroups(): Promise<FirewallGroup[]> {
    const response = await this.get<GetFirewallGroupsResponseDto>("/api/v1/firewall/groups");
    return response.groups;
  }

  async createGroup(params: CreateFirewallGroupRequestDto): Promise<FirewallGroup> {
    const response = await this.post<CreateFirewallGroupResponseDto>("/api/v1/firewall/groups", params);
    return response.group;
  }

  async deleteGroup(groupId: string): Promise<void> {
    await this.delete<void>(`/api/v1/firewall/groups/${groupId}`);
  }

  async createRule(groupId: string, params: CreateFirewallRuleRequestDto): Promise<FirewallRule> {
    return await this.post<FirewallRule>(`/api/v1/firewall/groups/${groupId}/rules`, params);
  }

  async addResource(groupId: string, params: AddResourceToFirewallRequestDto): Promise<void> {
    await this.post<void>(`/api/v1/firewall/groups/${groupId}/resources`, params);
  }
}

export const firewallApiClient: FirewallApiClient = new FirewallApiClient();
