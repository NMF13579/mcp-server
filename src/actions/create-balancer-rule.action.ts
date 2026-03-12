import { balancersApiClient } from "../api/balancers";
export const createBalancerRuleAction = async (balancerId: string, protocol: string, port: number, backendPort: number) => {
  return await balancersApiClient.createRule(balancerId, { protocol, port, backend_port: backendPort });
};
