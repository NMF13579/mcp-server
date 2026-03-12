import { firewallApiClient } from "../api/firewall";
export const createFirewallRuleAction = async (groupId: string, protocol: string, direction: string, portFrom?: number, portTo?: number, sourceIp?: string) => {
  return await firewallApiClient.createRule(groupId, { protocol, direction, port_from: portFrom, port_to: portTo, source_ip: sourceIp });
};
