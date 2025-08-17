<template>
  <div class="item">
    <span class="child"><span class="author">@{{ parentmsg.author}}</span> 　
      <mavon-editor 
          class="replymd"
          v-model="parentmsg.body"
          :subfield="false"
          defaultOpen="preview"
          :toolbarsFlag="false"
          :editable="false"
          :scrollStyle = true
          :ishljs="true"
      ></mavon-editor>
    </span>

    <div v-if="parentmsg.author == userObj.username">
      <n-button quaternary @click="edit(parentmsg)">编辑</n-button>
      <div v-if="editFlag">
        <div id="main">
          <mavon-editor v-model="content" ref="md" m-y-3 @imgAdd="uploadImage" /> 
        </div>
        <n-button quaternary m-r-2 @click="refresh(parentmsg)">更新</n-button>
        <n-button quaternary @click="clear">取消</n-button>
      </div>
    </div>

    <div v-else>
      <n-button quaternary @click="reply(parentmsg)">回复</n-button>
    </div>

    <div v-if="replyFlag">
      <div id="main2">
        <mavon-editor v-model="content" ref="md" m-y-3 @imgAdd="uploadImage" /> 
      </div>

      <n-button quaternary m-r-2 @click="replypost(parentmsg.author, parentmsg.permlink, parentmsg)">提交</n-button>
      <n-button quaternary @click="clear">取消</n-button>
    </div>

    <ul v-if="parentmsg.child" class="child">
      <Allreplylist v-for="(item,index) in parentmsg.child"  :parentmsg="item" :key="index"></Allreplylist>
    </ul>

  </div>
</template>


<script setup>
import { NButton, createDiscreteApi } from "naive-ui"
let { message } = createDiscreteApi(["message"])

defineProps({
  parentmsg:{
    type: Object
  }
})

const userObj = useCookie('user')
const editFlag = ref(false)
const replyFlag = ref(false)
const content = ref()
const md = ref()

const uploadImage = async(pos, file) => {
  let res = await upImage(pos, file)
  md.value.$img2Url(pos, res)
}

const reply = (parentmsg) => {
  replyFlag.value = true

  if(parentmsg.children == 0){
    parentmsg.child =  []
  }

}

const replypost = async (parentAuthor, parentPermlink,  parentmsg) => {
  replyFlag.value = false

  let wif = userObj.value.wif
  let author = userObj.value.username
  let permlink = getPermlink()
  let title = ''
  let body = content.value
  let tags = ['cn', 'cn-reader', 'miao']
  let jsonMetadata = {"tags": tags, "dapp": "miao", "format": "markdown"}

  if(body == ''){
    message.error("文本不能为空！", { duration: 5e3 })
    return
  }
 
  //把数据拼成一个JSON，直接显示在前端
  let reply = {
    "parent_author": parentAuthor,
    "parent_permlink": parentPermlink,
    "title": title,
    "author": author,
    "permlink": permlink,
    "body": body,
    "created": new Date().toISOString().split('.')[0],
    "json_metadata": JSON.stringify(jsonMetadata)
  }
  parentmsg.child.push(reply)

  //发布到hive上
  let body2 = {
    wif, 
    parentAuthor, 
    parentPermlink,
    author, 
    permlink, 
    title, 
    body, 
    jsonMetadata
  }
  // console.log(213, "body", body2)
  const { data, pending, error} = await postHttp2("/api/posttohive", body2)
  if(error.value){
    message.error("回复失败！\n"+error.value, { duration: 5e3 })
  } else {
    message.success("回复成功", { duration: 5e3 })
  }
  content.value = ''
}

const edit = (parentmsg) => {
  editFlag.value = true
  content.value = parentmsg.body
}

const refresh = async (parentmsg) => {
  editFlag.value = false

  // $set(parentmsg, "body", this.text)
  parentmsg.body = content.value

  let wif = userObj.value.wif
  let author = userObj.value.username
  let parentAuthor = parentmsg.parent_author
  let parentPermlink = parentmsg.parent_permlink
  let permlink = parentmsg.permlink
  let title = parentmsg.title
  let body = content.value
  let jsonMetadata = parentmsg.json_metadata

  //发布到hive上
  // this.postToHive(wif, parentAuthor, parentPermlink, author, permlink, title, body, jsonMetadata)
  let body2 = {
    wif, 
    parentAuthor, 
    parentPermlink,
    author, 
    permlink, 
    title, 
    body, 
    jsonMetadata
  }
  // console.log(213, "body", body2)
  const { data, pending, error} = await postHttp2("/api/posttohive", body2)
  if(error.value){
    message.error("更新失败！\n"+error.value, { duration: 5e3 })
  } else {
    message.success("更新成功", { duration: 5e3 })
  }
  content.value = ''
}

const clear = () => {
  replyFlag.value = false
  editFlag.value = false
  content.value = ''
}

</script>

<style>
  .item{
    padding: 0.2rem 0.2rem;
    /*border: 1px dashed #ddd;*/
    margin-bottom: 1.5rem;
    background-color: rgb(255, 255, 255);
  }

  .child{
    display: block;
    margin-bottom: 0.2rem;
  }

  .author{
    padding: 0.3rem;
    /* display: block; */
  }

  
  #main{
    width: 95%;
    /* height: 20rem; */
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .replymd{
    min-height: auto;
    box-shadow: transparent;
  }
</style>