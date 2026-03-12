import { balancersApiClient } from "../api/balancers";
export const getBalancersAction = async () => {
  return await balancersApiClient.getBalancers();
};
