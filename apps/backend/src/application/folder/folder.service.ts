import { FolderRepository } from '../../infrastructure/repository/folder.repository'

export class FolderService {

  constructor(
    private readonly folderRepo: FolderRepository
  ) {}

  async getRoot() {
    return this.folderRepo.findRootFolders()
  }

  async getChildren(id: string) {
    return this.folderRepo.findChildren(id)
  }

}