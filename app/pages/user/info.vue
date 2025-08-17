<template>
<div px-10 pt-5>
   <div text-center>
    <h2>{{ user.username }}</h2> 
    <p mb-3>欢迎您回来！</p>
    <p>喵星聚焦于Web3创作工具的开发，引领您进入Web3的世界！ </p>
   </div>
   
</div>
</template>

<script setup>
definePageMeta({
  middleware:["auth"]
})
// await sleep()

const user = useCookie('user')

</script>
