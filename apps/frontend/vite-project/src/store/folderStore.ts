import { ref } from 'vue'
import type { Folder, File } from '../types/folder'
import {
  getFolderChildren,
  getFolderFiles
} from '../services/folderService'

export const selectedFolder = ref<Folder | null>(null)
export const folderChildren = ref<Folder[]>([])
export const files = ref<File[]>([])
export const folderStack = ref<Folder[]>([])
export const searchQuery = ref<string>('')
export const previewFolder = ref<Folder | null>(null)

export function selectFolder(folder: Folder){
    previewFolder.value = folder
  }

export async function navigate(folder: Folder){

  const current =
    folderStack.value[
      folderStack.value.length - 1
    ]

  if(current?.id === folder.id) return

  folderStack.value.push(folder)
  selectedFolder.value = folder

  folderChildren.value =
    await getFolderChildren(folder.id.toString())

  files.value =
    await getFolderFiles(folder.id.toString())
}

export async function goBack(){

  if(folderStack.value.length <= 1) return

  folderStack.value.pop()

  const last =
    folderStack.value[
      folderStack.value.length - 1
    ]

  if(!last) return

  selectedFolder.value = last

  folderChildren.value =
    await getFolderChildren(last.id.toString())

  files.value =
    await getFolderFiles(last.id.toString())
}