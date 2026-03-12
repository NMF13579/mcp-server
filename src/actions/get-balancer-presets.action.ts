import { balancersApiClient } from "../api/balancers";
export const getBalancerPresetsAction = async () => {
  return await balancersApiClient.getPresets();
};
