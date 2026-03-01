<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import FolderTreeNode from './FolderTreeNode.vue'
import { navigate } from '../store/folderStore'

const roots = ref<any[]>([])

onMounted(async()=>{
  const res = await axios.get(
    'http://localhost:3000/api/v1/folders/root'
  )

  roots.value = res.data

  if(res.data.length > 0){
    navigate(res.data[0])
  }
})
</script>

<template>
  <div>
    <FolderTreeNode
      v-for="root in roots"
      :key="root.id"
      :node="root"
    />
  </div>
</template>