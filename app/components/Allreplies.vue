<template>
  <h3>留言</h3>
  <!--加载动画-->
  <div v-if="pending"><img :src="loading" alt="miao loading" /></div>
  <div class="reply" v-else>
      <div v-for="item in data.result">
          <Allreplylist :parentmsg="item"></Allreplylist>
      </div> 
  </div>
</template>

<script setup>
import loading from "/loading.gif"

const props = defineProps({
  otherreply:{
    type: Object,
    default: {}
  }
})


const route = useRoute()
const author = route.params.author
const permlink = route.params.permlink

let body = {
    author,
    permlink
}
const { data, pending } = await postHttp2("/api/getallreplies", body)

watch(props, () => {
  data.value.result.push(props.otherreply)
})

</script>