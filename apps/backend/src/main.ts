import 'dotenv/config'
import { Elysia } from 'elysia'
import { cors } from '@elysiajs/cors'
import { folderController } from './interfaces/http/folder.controller'

new Elysia()
  .use(cors({
    origin: 'http://localhost:5173'
  }))
  .use(folderController)
  .listen(3000)

console.log('Server running on http://localhost:3000')