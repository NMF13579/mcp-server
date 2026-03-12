import { domainsApiClient } from "../api/domains";

export const deleteDomainAction = async (fqdn: string): Promise<void> => {
  await domainsApiClient.deleteDomain(fqdn);
};
