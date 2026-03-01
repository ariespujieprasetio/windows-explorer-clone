import { Elysia } from 'elysia'
import { FolderRepository } from '../../infrastructure/repository/folder.repository'
import { FolderService } from '../../application/folder/folder.service'
import { FileRepository } from '../../infrastructure/repository/file.repository'
import { FileService } from '../../application/file/file.service'

const folderRepo = new FolderRepository()
const folderService = new FolderService(folderRepo)

const fileRepo = new FileRepository()
const fileService = new FileService(fileRepo)

export const folderController = new Elysia({
  prefix: '/api/v1/folders'
})
  .get('/root', () => folderService.getRoot())

  .get('/:id/children', ({ params }) =>
    folderService.getChildren(params.id)
  )

  .get('/:id/files', ({ params }) =>
    fileService.getByFolder(params.id)
  )