<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import FolderTreeNode from './FolderTreeNode.vue'
import { selectedFolder } from '../store/folderStore'
import { navigate } from '../store/folderStore'

const props = defineProps<{
  node:any
}>()

const isOpen = ref(false)
const children = ref<any[]>([])
const loaded = ref(false)

async function toggle() {

  isOpen.value = !isOpen.value

  if (!loaded.value && isOpen.value) {
    const res = await axios.get(
      `http://localhost:3000/api/v1/folders/${props.node.id}/children`
    )
    children.value = res.data
    loaded.value = true
  }
}
</script>

<template>
  <div style="margin-left:12px">

    <div @click="navigate(node)" style="cursor:pointer">
      📁 {{node.name}}
    </div>

    <transition name="expand">
      <div
        v-if="isOpen"
        style="margin-left:16px"
      >
        <FolderTreeNode
          v-for="child in children"
          :key="child.id"
          :node="child"
        />
      </div>
    </transition>

  </div>
</template>

<style scoped>
.expand-enter-active,
.expand-leave-active {
  transition: all 0.2s ease;
  overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
  max-height: 0;
  opacity: 0;
}

.expand-enter-to,
.expand-leave-from {
  max-height: 300px;
  opacity: 1;
}
</style>