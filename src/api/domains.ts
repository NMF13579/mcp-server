import { BaseApiClient } from "./client";
import { Domain } from "../types/domain.type";
import { DnsRecord } from "../types/dns-record.type";
import { CreateDomainRequestDto } from "../types/dto/create-domain-request.dto";
import { CreateDomainResponseDto } from "../types/dto/create-domain-response.dto";
import { GetDomainsResponseDto } from "../types/dto/get-domains-response.dto";
import { AddDnsRecordRequestDto } from "../types/dto/add-dns-record-request.dto";
import { AddDnsRecordResponseDto } from "../types/dto/add-dns-record-response.dto";

/**
 * API клиент для работы с доменами Timeweb Cloud
 */
export class DomainsApiClient extends BaseApiClient {
  /**
   * Получить список доменов пользователя
   */
  async getDomains(): Promise<Domain[]> {
    const response = await this.get<GetDomainsResponseDto>("/api/v1/domains");
    return response.domains;
  }

  /**
   * Получить информацию о домене
   */
  async getDomain(fqdn: string): Promise<Domain> {
    return await this.get<Domain>(`/api/v1/domains/${fqdn}`);
  }

  /**
   * Создать новый домен
   */
  async createDomain(params: CreateDomainRequestDto): Promise<Domain> {
    const response = await this.post<CreateDomainResponseDto>(
      "/api/v1/domains",
      params
    );
    return response.domain;
  }

  /**
   * Удалить домен
   */
  async deleteDomain(fqdn: string): Promise<void> {
    await this.delete<void>(`/api/v1/domains/${fqdn}`);
  }

  /**
   * Добавить DNS запись
   */
  async addDnsRecord(fqdn: string, params: AddDnsRecordRequestDto): Promise<DnsRecord> {
    const response = await this.post<AddDnsRecordResponseDto>(
      `/api/v1/domains/${fqdn}/dns-records`,
      params
    );
    return response.dns_record;
  }

  /**
   * Получить DNS записи домена
   */
  async getDnsRecords(fqdn: string): Promise<DnsRecord[]> {
    const response = await this.get<{ dns_records: DnsRecord[] }>(
      `/api/v1/domains/${fqdn}/dns-records`
    );
    return response.dns_records;
  }

  /**
   * Удалить DNS запись
   */
  async deleteDnsRecord(fqdn: string, recordId: string): Promise<void> {
    await this.delete<void>(`/api/v1/domains/${fqdn}/dns-records/${recordId}`);
  }
}

export const domainsApiClient: DomainsApiClient = new DomainsApiClient();
