import { domainsApiClient } from "../api/domains";
import { DnsRecord } from "../types/dns-record.type";

export const addDnsRecordAction = async (
  fqdn: string,
  type: string,
  name: string,
  value: string,
  priority?: number,
  ttl?: number
): Promise<DnsRecord> => {
  return await domainsApiClient.addDnsRecord(fqdn, {
    type,
    name,
    value,
    priority,
    ttl,
  });
};
