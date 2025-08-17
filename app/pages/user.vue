<template>
    <div subContainer> 
        <n-grid x-gap="20" cols="16" item-responsive responsive="screen">
            <n-grid-item span="1 l:3" >
                <!-- 手机端 -->
                <div class="i-mdi-chevron-double-right text-2xl" 
                    mt-20 block lg:hidden  
                    text-gray-600 
                    @click="activate('left')"
                />

                <!-- 左侧菜单 -->
                <ul class="center-menu" hidden lg:block>
                    <li :class="{'active':(item.path == activeName)}" 
                    v-for="(item,index) in menus" :key="index"
                    @click="navigate(item)">
                        {{ item.title }}
                    </li>
                </ul>
            </n-grid-item>

            <n-grid-item span="15 l:13">
                <div bg-white rounded-3 mt-4 min-h-86vh>
                    <NuxtPage />
                </div>
            </n-grid-item>
        </n-grid>

        <!-- 手机弹出框-->
        <div
        id="drawer-target"
        >
        </div>
        <n-drawer
            v-model:show="active"
            :width="200"
            :height="200"
            :placement="placement"
            :trap-focus="false"
            :block-scroll="false"
            to="#drawer-target"
        >  
        <n-drawer-content closable>
            <ul class="center-menu">
                <li :class="{'active':(item.path == activeName)}" 
                v-for="(item,index) in menus" :key="index"
                @click="navigate(item)">
                    {{ item.title }}
                </li>
            </ul>
        </n-drawer-content>
        </n-drawer>
        <!-- /弹出框-->
    </div>
</template>

<script setup>
import { NButton, NDrawer, NDrawerContent, NGrid, NGridItem, createDiscreteApi } from "naive-ui"
definePageMeta({
    middleware:["auth"]
})
useHead({
  title:"用户中心"
})
const route = useRoute()
const activeName = computed(()=>route.path)
//菜单切换
const active = ref(false)
const placement = ref("left")
const activate = (place) => {
    active.value = true
    placement.value = place
}

const menus = [{
    title:"基本信息",
    path:"/user/info"
},{
    title:"文章列表",
    path:"/user/articles"
},{
    title:"给你的留言",
    path:"/user/reply"
},{
    title:"你的留言",
    path:"/user/comment"
},{
    title:"草稿箱",
    path:"/user/drafts"
}]

const navigate = (item) => {
    navigateTo({  path: item.path })
}
</script>

<style>
.center-menu {
    @apply list-none bg-white rounded-3;
}
.center-menu li {
    @apply p-l-4 py-3 text-sm cursor-pointer hover:( bg-blue-50);
}
.center-menu .active {
    @apply font-bold text-blue-400 bg-gray-100;
}
</style>