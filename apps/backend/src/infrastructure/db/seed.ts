import 'dotenv/config'
import { db } from './index'
import { folders, files } from './schema'

async function seed() {

  // ROOT
  const rootInsert = await db.insert(folders).values({
    name: 'Root Folder',
    parentId: null
  }).returning()

  const root = rootInsert[0]!

  // CHILD 1
  const child1Insert = await db.insert(folders).values({
    name: 'Documents',
    parentId: root.id
  }).returning()

  const child1 = child1Insert[0]!

  // CHILD 2
  const child2Insert = await db.insert(folders).values({
    name: 'Images',
    parentId: root.id
  }).returning()

  const child2 = child2Insert[0]!

  // NESTED
  const nestedInsert = await db.insert(folders).values({
    name: 'Project A',
    parentId: child1.id
  }).returning()

  const nested = nestedInsert[0]!

  // FILES
  await db.insert(files).values([
    {
      name: 'resume.pdf',
      folderId: child1.id
    },
    {
      name: 'design.png',
      folderId: child2.id
    },
    {
      name: 'readme.txt',
      folderId: nested.id
    }
  ])

  console.log('🌱 Seeding done')
}

seed()