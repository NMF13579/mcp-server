import { domainsApiClient } from "../api/domains";
import { Domain } from "../types/domain.type";

export const createDomainAction = async (fqdn: string): Promise<Domain> => {
  return await domainsApiClient.createDomain({ fqdn });
};
