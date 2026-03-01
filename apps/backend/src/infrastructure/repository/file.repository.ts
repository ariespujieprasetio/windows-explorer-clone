import { db } from '../db'
import { files } from '../db/schema'
import { eq } from 'drizzle-orm'

export class FileRepository {

  async findByFolderId(folderId: string) {
    return db
      .select()
      .from(files)
      .where(eq(files.folderId, folderId))
  }

}