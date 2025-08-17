<template>
  <div p-t-1>

    <div v-if="!pending" v-for="post in history" class="article"> 
        <NuxtLink :to="'/edit/'+post.permlink"> <div class="i-mdi-playlist-edit" text-6 mr-2 /></NuxtLink>
        <NuxtLink :to="'/post/@'+post.author+'/'+post.permlink"> <span text-size-3 m-r-3> {{ formatTime(post.created) }} </span>{{ post.title }}</NuxtLink>
    </div>

    <!--加载动画-->
    <div text-center v-if="loadingFlag"><img :src="loading" alt="miao loading" /></div>


    <div text-center m-b-10 v-if="moreFlag">
      <n-button variant="outline-primary" @click="getmore" :disabled="clickFlag">查看更多</n-button>
    </div> 
    <br/><br/>
  </div>
</template>

<script setup>
import { NButton, createDiscreteApi } from "naive-ui"
import loading from "/loading.gif"
let { message } = createDiscreteApi(["message"])
definePageMeta({
    middleware:["auth"]
})
useHead({
  title:"文章列表"
})

const userObj = useCookie('user')
const permlink = ref()
let temp = []
let history = ref()
let clickFlag = ref(false)
let moreFlag = ref(false)
let loadingFlag = ref(true)


let limit = 20
let body = {
  author: userObj.value.username,
  permlink: '',
  limit: limit
}
const { data, pending, error} = await postHttp2("/api/getarticles", body)

if(data.value) {
  let posts = data.value.result
  loadingFlag.value = false
  moreFlag.value = true

  for (let i in posts) {
    temp.push(posts[i])
  }
  history.value = temp
  permlink.value = posts[posts.length - 1].permlink
}

const getmore = async () => {
  loadingFlag.value = true
  moreFlag.value = false
  clickFlag.value = true

  let body2 = {
    author: userObj.value.username,
    permlink: permlink.value,
    limit: limit
  }
  const { data: dataX, error: errorX } = await postHttp2("/api/getarticles", body2) 
  if(errorX.value) {
    message.error("失败！\n"+errorX.value, { duration: 5e3 })
    return
  }
   
  let posts2 = dataX?.value.result
  if(posts2.length == 0){ 
    //没有更多数据了
    message.info("没有更多数据了", { duration: 5e3 })
    loadingFlag.value = false
    return
  }

  for (let i in posts2) {
    temp.push(posts2[i])
  }
  history.value = temp
  permlink.value = posts2[posts2.length - 1].permlink
  loadingFlag.value = false
  moreFlag.value = true
  clickFlag.value = false
}

</script>
