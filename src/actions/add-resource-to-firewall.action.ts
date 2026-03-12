import { firewallApiClient } from "../api/firewall";
export const addResourceToFirewallAction = async (groupId: string, resourceId: string, resourceType: string): Promise<void> => {
  await firewallApiClient.addResource(groupId, { resource_id: resourceId, resource_type: resourceType });
};
