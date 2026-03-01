import { FileRepository } from '../../infrastructure/repository/file.repository'

export class FileService {

  constructor(
    private readonly fileRepo: FileRepository
  ) {}

  async getByFolder(folderId: string) {
    return this.fileRepo.findByFolderId(folderId)
  }

}