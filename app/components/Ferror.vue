<template>
    <div class="pt-[50px]">
        <n-result
            status="500"
            title="错误"
            :description="error"
        >
            <template #icon>
                <img src="~/assets/img/cat4.png" alt="喵星">
            </template>
            <template #footer>
                <n-button @click="handleError">回到首页</n-button>
            </template>
        </n-result>
    </div>
</template>

<script setup>
import { NButton, NResult } from "naive-ui"

defineProps({
  error: Object
})
const handleError = () => clearError({ redirect: '/' })
</script>