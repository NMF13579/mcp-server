import { domainsApiClient } from "../api/domains";

export const getDomainsAction = async () => {
  return await domainsApiClient.getDomains();
};
