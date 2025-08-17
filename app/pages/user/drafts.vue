<template>
<div px-10 pt-5>
   <div text-center>
    <!-- <h3>草稿箱</h3>  -->
    <div v-if="drafts == null">草稿箱为空</div>
    <div v-else>
      <ClientOnly>      
         <mavon-editor 
            p-t-3
            v-model="drafts"
            :subfield="false"
            defaultOpen="preview"
            :toolbarsFlag="false"
            :editable="false"
            :scrollStyle = true
            :ishljs="true"
        ></mavon-editor>
      </ClientOnly>
      <div m-t-6>
        <n-button @click="submit" m-t-2 m-b-10 m-r-4 w-20>重新编辑</n-button>
        <n-button @click="delect" m-t-2 m-b-10 w-20>删除</n-button>
      </div>
      
    </div>
    
   </div>
</div>
</template>

<script setup>
import { NButton, createDiscreteApi } from "naive-ui"
definePageMeta({
  middleware:["auth"]
})

const drafts = ref(null)
const getDrafts = () => {
  let res = localStorage.getItem("articleDrafts")
  if(res != null){
    drafts.value = res
  }
}

const delect = () => {
  localStorage.setItem('articleDrafts', null)
  drafts.value = null
}

const submit = () => {
  navigateTo({
    path: '/dpost'
  })
}

if(process.client){
  getDrafts()
}


</script>
