import { firewallApiClient } from "../api/firewall";
export const createFirewallGroupAction = async (name: string, description?: string) => {
  return await firewallApiClient.createGroup({ name, description });
};
