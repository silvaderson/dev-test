import { BaseService } from "./BaseService";
import { Client } from "@/types/api/Client";

class ClientService extends BaseService {
  constructor() {
    super("client");
  }

  async getAll(document?: string): Promise<Client[]> {
    const filter = document ? `?document=${document}` : "";
    return await this.get<Client[]>(filter);
  }

  async create(client: Client): Promise<string> {
    return await this.post<Client, string>("", client);
  }

  async getById(id: string): Promise<Client> {
    return await this.get<Client>(id);
  }

  async update(id: string, client: Client): Promise<void> {
    return await this.put<Client, void>(id, client);
  }

  async uploadCsv(file: File): Promise<void> {
    const formData = new FormData();
    formData.append("file", file);
    return await this.post<FormData, void>("import", formData);
  }
}

export default new ClientService();