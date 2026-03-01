import { db } from '../db'
import { folders } from '../db/schema'
import { eq, isNull } from 'drizzle-orm'

export class FolderRepository {

  async findRootFolders() {
    return db
      .select()
      .from(folders)
      .where(isNull(folders.parentId))
  }

  async findChildren(parentId: string) {
    return db
      .select()
      .from(folders)
      .where(eq(folders.parentId, parentId))
  }

}