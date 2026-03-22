import { BaseService } from "./BaseService";
import { Client } from "@/types/api/Client";

class ClientService extends BaseService {
  constructor() {
    super("client");
  }

  async getAll(): Promise<Client[]> {
    return await this.get<Client[]>("");
  }

  async getByDocument(document: string): Promise<Client[]> {
    return await this.get<Client[]>(`document?documentNumber=${document}`);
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

  async uploadCSV(file: File): Promise<void> {
    const formData = new FormData();
    formData.append("file", file);

    return await this.post<FormData, void>("upload", formData);
  }
}

export default new ClientService();