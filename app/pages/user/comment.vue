<template>
<div px-10 pt-5 v-if="!pending">
    <div v-if="data.result.length == 0">暂无新的留言</div>
    <div class="content2" v-for="comment in data.result">
      <p class="posttime">@{{ comment.author }}　{{ formatTime(comment.created) }}</p>
      <NuxtLink :to="'/post/@'+comment.parent_author+'/'+comment.parent_permlink">
        <mavon-editor 
          class="replymd"
          v-model="comment.body"
          :subfield="false"
          defaultOpen="preview"
          :toolbarsFlag="false"
          :editable="false"
          :scrollStyle = true
          :ishljs="true"
        ></mavon-editor>
      </NuxtLink>

      </div>

    <!--加载动画-->


    <!-- <div class="btn">
      <b-button variant="outline-primary" @click="getNext">查看更多</b-button>
    </div> -->

  
</div>
</template>

<script setup>
definePageMeta({
  middleware:["auth"]
})
// await sleep()

const userObj = useCookie('user')
let author = userObj.value.username
let limit = 30

let body = {
    author,
    limit
  }
const { data, pending, error} = await postHttp2("/api/getcomment", body)

</script>


<style>

  .posttime{
    font-size: 0.8rem;
    display: inline;
  }
  .content2{
    color: rgba(55,53,58,0.75);
    margin: 0.8rem auto;
    padding-bottom: 0.5rem;
    width: 95%;
  }

  .replymd{
    min-height: auto;
    box-shadow: transparent;
  }
  
</style>
