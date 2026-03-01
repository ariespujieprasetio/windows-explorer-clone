import axios from 'axios'

export async function getFolderChildren(id:string){
  const res = await axios.get(
    `http://localhost:3000/api/v1/folders/${id}/children`
  )
  return res.data
}

export async function getFolderFiles(id:string){
  const res = await axios.get(
    `http://localhost:3000/api/v1/folders/${id}/files`
  )
  return res.data
}