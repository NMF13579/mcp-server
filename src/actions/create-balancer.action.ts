import { balancersApiClient } from "../api/balancers";
export const createBalancerAction = async (name: string, protocol: string, port: number) => {
  return await balancersApiClient.createBalancer({ name, protocol, port });
};
