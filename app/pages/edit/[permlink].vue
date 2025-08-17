<template>
  <div editor>
  <ClientOnly>
    <n-input
        v-model:value="titleX"
        type="text"
        placeholder="请输入标题"
        m-t-5
    />
   
    <mavon-editor v-model="content" ref="md" h-630px m-y-3 @imgAdd="uploadImage" /> 
    
    <!-- 标签选项 -->
    <div m-y-3>选择标签或填写：
      <n-checkbox-group v-model:value="tagOption">
        <n-space item-style="display: flex;">
          <n-checkbox value=" agent " label="智能体" />
          <n-checkbox value=" assistants " label="智能助手" />
          <n-checkbox value=" aijoe " label="AI·Joe" />
          <n-checkbox value=" blockchain " label="区块链" />
          <n-checkbox value=" cryptocurrency " label="加密货币" /> 
          <n-checkbox value=" bitcoin " label="比特币" />
          <n-checkbox value=" ethereum " label="以太坊" />
          <n-checkbox value=" fintech " label="科技金融" />	
          <n-checkbox value=" machinelearning " label="机器学习" />
          <n-checkbox value=" smartcontract " label="智能合约" />
          <n-checkbox value=" decentralized " label="去中心化" />
          <n-checkbox value=" web3 " label="Web3" />  
          <n-checkbox value=" defi " label="DeFi" />  
          <n-checkbox value=" memecoin " label="Memecoin" />  
        </n-space>
      </n-checkbox-group>
    </div>

    <div m-b-3>
      <n-input
          v-model:value="tagsX"
          type="text"
          placeholder="输入英文标签，以逗号或空格分隔"
      />
    </div>
    
    <!--加载动画-->
    <div text-center v-if="loadingFlag"><img :src="loading" alt="miao loading" /></div>

    <n-button @click="submit" m-t-4 m-b-10 w-25 :disabled="clickFlag">重新发布</n-button>
  </ClientOnly>
  </div>
</template>

<script setup>
import { NInput, NCheckboxGroup, NSpace, NCheckbox, NButton, createDiscreteApi } from "naive-ui"
import loading from "/loading.gif"
let { message } = createDiscreteApi(["message"])

definePageMeta({
  middleware:["auth"]
})
useHead({
  title:"修改文章"
})

const userObj = useCookie('user')
const titleX = ref('')
const md = ref()
const content = ref()
const category = ref()
const tagOption = ref(' ')
const tagsX = ref('cn  cn-reader ')
const clickFlag = ref(false)
const loadingFlag = ref(true)

const route = useRoute()
const author = userObj.value.username
const wif = userObj.value.wif
const permlink = route.params.permlink

// 先查询文章
let body = {
    author,
    permlink
  }
const { data, pending, error} = await postHttp2("/api/getonepost", body)
if(data.value) {
  titleX.value = data.value.result.title
  category.value = data.value.result.category
  content.value = data.value.result.body
  tagsX.value = JSON.parse(data.value.result.json_metadata).tags.join(" ")
  loadingFlag.value = false
  console.log(8869, titleX.value, tagsX.value)
}

watch(tagOption, () => {
  tagsX.value += tagOption.value[[tagOption.value.length - 1]]
}, {flush: 'pre', immediate: true, deep: true})

 
const uploadImage = async(pos, file) => {
    let res = await upImage(pos, file)
    md.value.$img2Url(pos, res)
}

const submit = async () => {
  clickFlag.value = true
  loadingFlag.value = true
  let parentAuthor = ''
  let parentPermlink = category.value
  let title = titleX.value
  let body = content.value
  let text = tagsX.value.replace(/\,/g,' ')  //去除，号
  let tags = text.trim().split(/\s+/)
  let jsonMetadata = {"tags": tags, "dapp": "miao", "format": "markdown"}

  if(title == '' || body == ''){
    message.error("标题和文本不能为空！", { duration: 5e3 })
    return
  }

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
  // console.log(2213, "body", body2)
  const { data, pending, error} = await postHttp2("/api/posttohive", body2)
  // console.log(666, data?.value)

  if(error.value){
    message.error("发布失败！\n"+error.value, { duration: 5e3 })
    clickFlag.value = false
    loadingFlag.value = false
  } else {
    message.success("重新发布成功", { duration: 5e3 })
    await sleep()
    navigateTo("/user/articles")
  }
}
</script>
