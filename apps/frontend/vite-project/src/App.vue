<script setup lang="ts">
import FolderExplorer from './components/FolderExplorer.vue'
import {
  selectedFolder,
  folderChildren,
  files,
  navigate,
  goBack,
  folderStack,
  searchQuery,
  previewFolder,
  selectFolder
} from './store/folderStore'

import { computed } from 'vue'

const filteredFolders = computed(()=>{
  return folderChildren.value.filter(f =>
    f.name.toLowerCase().includes(
      searchQuery.value.toLowerCase()
    )
  )
})

const filteredFiles = computed(()=>{
  return files.value.filter(f =>
    f.name.toLowerCase().includes(
      searchQuery.value.toLowerCase()
    )
  )
})
</script>

<template>
  <div style="display:flex; height:100vh;">

    <!-- LEFT PANEL -->
    <div style="width:40%; border-right:1px solid #ccc; padding:10px;">
      <h3>Folders</h3>
      <FolderExplorer/>
    </div>

    <!-- RIGHT PANEL -->
    <div style="width:60%; padding:10px;">
      <h3>Details</h3>

      <!-- ⭐ BREADCRUMB -->
      <div style="margin-bottom:10px;">
        <button
          @click="goBack"
          :disabled="folderStack.length <= 1"
        >
          ⬅ Back
        </button>

        <span
          v-for="f in folderStack"
          :key="f.id"
        >
          / {{f.name}}
        </span>
      </div>

      <div v-if="selectedFolder">

        <h4>{{selectedFolder.name}}</h4>

        <!-- 🔍 SEARCH -->
        <input
          v-model="searchQuery"
          placeholder="Search..."
          style="
            width:100%;
            padding:6px;
            margin-bottom:10px;
          "
        />

        <!-- 👉 SUB FOLDERS -->
        <div
          v-for="f in filteredFolders"
          :key="f.id"
          @click="selectFolder(f)"
          @dblclick="navigate(f)"
          :style="{
            cursor:'pointer',
            background:
              previewFolder?.id === f.id
              ? '#2a2a2a'
              : 'transparent'
          }"
        >
          📁 {{f.name}}
        </div>

        <!-- 👉 FILES -->
        <div
          v-for="file in filteredFiles"
          :key="file.id"
        >
          📄 {{file.name}}
        </div>

      </div>

    </div>

  </div>
</template>