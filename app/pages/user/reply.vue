<template>
<div px-10 pt-5 v-if="!pending">
  <div text-center v-if="data.result.length == 0">暂无新的留言</div>
  <div class="content2" v-for="reply in data.result.reverse()">
    <p class="posttime">@{{ reply[1].op[1].author }}　{{ formatTime(reply[1].timestamp) }}</p><br>
    <NuxtLink :to="'/post/@'+reply[1].op[1].parent_author+'/'+reply[1].op[1].parent_permlink">
      <mavon-editor 
        class="replymd"
        v-model="reply[1].op[1].body"
        :subfield="false"
        defaultOpen="preview"
        :toolbarsFlag="false"
        :editable="false"
        :scrollStyle = true
        :ishljs="true"
      ></mavon-editor>
    </NuxtLink>
  </div>


</div>
</template>

<script setup>
definePageMeta({
  middleware:["auth"]
})

const userObj = useCookie('user')
let author = userObj.value.username
let limit = 300

let body = {
    author,
    limit
  }
const { data, pending, error} = await postHttp2("/api/getauthorreplies", body)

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