import { balancersApiClient } from "../api/balancers";
export const deleteBalancerAction = async (balancerId: string): Promise<void> => {
  await balancersApiClient.deleteBalancer(balancerId);
};
