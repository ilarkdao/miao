<template>
  <div subContainer>
    <div v-if="pending"> <Skeleton /> </div>
    <div v-else-if="error"> <Ferror :error="error" ></Ferror></div>
    <div class="content" v-else v-for="(item,index) in history" :key="index">
      <NuxtLink :to="'/post/@'+item.author+'/'+item.permlink">
        <div class="contentimg">
        <img
          width=98%
          mt-3
          :src="takeImage(item.body)"
          rounded-2
        /> 
        </div>
      </NuxtLink>
      <div class="title">
        <NuxtLink :to="'/post/'+'@'+item.author+'/'+item.permlink">
          <span style="font-size: 1.2rem">{{ item.title }}</span><br>
        </NuxtLink>
        <p class="posttime">@{{ item.author }} 　{{ formatTime(item.created) }}</p>
      </div>
      <p style="padding: 0 1rem 1rem 1rem">{{ abstractFn(item.body) }} ......</p> 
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

const author = ref()
const permlink = ref()
let temp = []
let history = ref()
let clickFlag = ref(false)
let moreFlag = ref(false)
let loadingFlag = ref(true)
let limit = 20  //每次查询的条数 20
console.log(1123, "start")  

let body = {
  tag: "hive-105017",
  limit: limit,
  author: '',
  permlink: ''
}

const { data, pending, error} = await postHttp2("/api/getcreated", body)

if(data.value) {
  let posts = data.value.result
  loadingFlag.value = false
  moreFlag.value = true

  for (let i in posts) {
    temp.push(posts[i])
  }
  history.value = temp
  author.value = posts[posts.length - 1].author
  permlink.value = posts[posts.length - 1].permlink
  console.log(2233, "end", author.value, permlink.value)
}

const getmore = async () => {
  loadingFlag.value = true
  moreFlag.value = false
  clickFlag.value = true

  let body2 = {
    tag: "hive-105017",
    limit: limit,
    author: author.value ,
    permlink: permlink.value
  }
  const { data: dataX, error: errorX } = await postHttp2("/api/getcreated", body2)
  // console.log(9956, "dataX", dataX.value)
  
  if(errorX.value) {
    message.error("失败！\n"+errorX.value, { duration: 5e3 })
    return
  }
   
  let posts2 = dataX.value.result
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
  author.value = posts2[posts2.length - 1].author
  permlink.value = posts2[posts2.length - 1].permlink
  loadingFlag.value = false
  moreFlag.value = true
  clickFlag.value = false
}

</script>
