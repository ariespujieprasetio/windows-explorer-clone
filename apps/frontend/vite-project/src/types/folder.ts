export interface Folder {
    id: number
    name: string
    parentId?: number | null
  }
  
  export interface File {
    id: number
    name: string
    folderId: number
  }