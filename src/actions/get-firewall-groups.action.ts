import { firewallApiClient } from "../api/firewall";
export const getFirewallGroupsAction = async () => {
  return await firewallApiClient.getGroups();
};
