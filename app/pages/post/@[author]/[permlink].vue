<template>
<div subContainer>
  <div v-if="pending"> <Skeleton /> </div>

  <div v-else-if="error"> 错误 {{ error }}</div>

  <div id="content" v-else>
    <ClientOnly>
        <div text-size-2xl text-center m-t-10>{{ post.result.title }}</div>
        <p text-center >@{{ post.result.author }} 　{{ formatTime(post.result.created) }}</p>
       
         <mavon-editor 
            p-t-3
            v-model="post.result.body"
            :subfield="false"
            defaultOpen="preview"
            :toolbarsFlag="false"
            :editable="false"
            :scrollStyle = true
            :ishljs="true"
        ></mavon-editor>

        <br> 标签（tags）: {{ JSON.parse(post.result.json_metadata).tags.join('　') }}
    </ClientOnly>
    <br>

    <!--加载动画-->
    <div text-center v-if="loadingFlag"><img :src="loading" alt="miao loading" /></div>

    <div flex v-if="userObj">
      <div v-if="userObj.username == author" m-t-4 m-b-3 m-r-4>
        <n-button w-15 @click="edit">编辑</n-button>
      </div>
      <div m-t-4 m-b-3>
        <n-button w-15 @click="reply">回复</n-button>
      </div>
    </div>

    <div v-if="replyFlag">
      <div>
        <mavon-editor v-model="content" ref="md" h-40px m-y-3 @imgAdd="uploadImage" /> 
      </div>

      <n-button quaternary m-r-2 @click="replypost">提交</n-button>
      <n-button quaternary @click="clear">取消</n-button>
    </div>
    
    <div v-if="!loadingFlag"><Allreplies :otherreply="areply" ></Allreplies></div>
    

  </div>

</div>
</template> 

<script setup>
import { NButton, createDiscreteApi } from "naive-ui"
import loading from "/loading.gif"
let { message } = createDiscreteApi(["message"])


const userObj = useCookie('user')
const route = useRoute()
const author = route.params.author
const permlink = route.params.permlink
let loadingFlag = ref(true)
// console.log(5769, "author",author, permlink)

const replyFlag = ref(false)
const md = ref()
const content = ref()
const areply = ref()

let body = {
    author,
    permlink
  }
const { data: post, pending, error} = await postHttp2("/api/getonepost", body)
if(post.value) {
  loadingFlag.value = false
}

useHead({
  title: post?.value.result.title
})

const edit = () => {
  navigateTo({
    path: '/edit/'+permlink
  })
}

const reply = () => {
  replyFlag.value = true
}

const uploadImage = async(pos, file) => {
    let res = await upImage(pos, file)
    md.value.$img2Url(pos, res)
}

const replypost = async () =>{
  replyFlag.value = false
  let replyauthor = userObj.value.username
  let replywif = userObj.value.wif
  let title = ''
  let body = content.value
  let replypermlink = getPermlink()
  let tags = ['cn', 'miao']
  let jsonMetadata = {"tags": tags, "dapp": "miao", "format": "markdown"}
  let body2 = {
    wif: replywif, 
    parentAuthor: author, 
    parentPermlink: permlink,
    author: replyauthor, 
    permlink: replypermlink, 
    title: title, 
    body: body, 
    jsonMetadata: jsonMetadata
  }

  //发布到hive上
  const { data, pending, error} = await postHttp2("/api/posttohive", body2)
  // console.log(666, data?.value)

  if(error.value){
    message.error("回复失败！\n"+error.value, { duration: 5e3 })
  } else {
    message.success("回复成功", { duration: 5e3 })
  }

  //把数据拼成一个JSON直接显示在前端
  let reply = {
    "parent_author": author,
    "parent_permlink": permlink,
    "title": title,
    "author": replyauthor,
    "permlink": replypermlink,
    "body": body,
    "created": new Date().toISOString().split('.')[0],
    "json_metadata": JSON.stringify(jsonMetadata)
  }
  areply.value = reply
  content.value = ''
}

const clear = () => {
  replyFlag.value = false
  content.value = ''
}

</script>