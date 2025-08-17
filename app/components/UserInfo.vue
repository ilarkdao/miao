<template>
    <div flex justify-center items-center>
        <a target="_blank" href="https://github.com/ilarkdao" text-gray-700>
            <div class="i-mdi-github" text-2xl mr-3 />
        </a>
        
        <a target="_blank" href="https://twitter.com/ilark_dao" text-gray-700>
            <div class="i-mdi-twitter" text-2xl mr-3 />
        </a>  
     
        <NuxtLink to="/question"  text-gray-700>
            <div class="i-mdi-progress-question" text-2xl mr-3 />
        </NuxtLink> 
        
        <NuxtLink to="https://signup.hive.io/" target="_blank" v-if="!userObj"  mr-2>
            <n-button secondary strong>注册</n-button>
        </NuxtLink> 
        <NuxtLink to="/login" v-if="!userObj">
            <n-button secondary strong>登录</n-button>
        </NuxtLink> 
        
        <n-dropdown v-if="userObj" :options="userOptions" @select="handleSelect">
            <!-- <img src="~/assets/img/user.svg" h-6 align-middle mr-3 alt="喵星用户" > userObj.avatar ||  -->
            <img :src="user" h-6 align-middle mr-3 alt="喵星用户" >
        </n-dropdown> 

    </div>
</template>

<script setup>
import {NButton, NDropdown, createDiscreteApi } from "naive-ui"
import user from "~/assets/img/user.svg"

const userObj = useCookie('user')

let userOptions = [
{
    label: "@"+userObj?.value?.username,
    key: "center",
},
{
    label: "文章列表",
    key: "articles",
},
{
    label: "给你的留言",   
    key: "reply",
},
{
    label: "你的留言",    
    key: "comment",
},
{
    label: "草稿箱",    
    key: "drafts",
},
{
    label: "退出",
    key: "logout",
}]
const handleSelect = (k)=>{
    console.log(k)
    switch (k) {
        case "articles":
            navigateTo({
                path:"/user/articles"
            })
            break;
        case "reply":
            navigateTo({
                path:"/user/reply"
            })
            break;
        case "comment":
            navigateTo({
                path:"/user/comment"
            })
            break;  
        case "drafts":
            navigateTo({
                path:"/user/drafts"
            })
            break;    
        case "logout":
            const { dialog } = createDiscreteApi(["dialog"])
            dialog.warning({
                content: "是否要退出登录？",
                positiveText: "退出",
                negativeText: "取消",
                onPositiveClick: async () => {
                    console.log(444)
                    userObj.value = null  
                    //刷新页面
                    // let router = useRouter()
                    // router.go(0)
                    navigateTo("/login")
                },
            });
            break;
        case "center":
            navigateTo({
                path:"/user/info"
            })
            break;
    }
}
</script>