<template>
    <h4 pb-4 text-xl text-gray-500 text-center> 登录 </h4>
    <n-form w-80 block outline-none ref="formRef" :model="form" :rules="rules" size="large">
        <n-form-item :show-label="false" path="username">
            <n-input v-model:value="form.username" placeholder="用户名"/>
        </n-form-item>
        <n-form-item :show-label="false" path="password">
            <n-input v-model:value="form.password" placeholder="发帖密钥或密码" type="password"/>
        </n-form-item>
        <div w-full mb-2>
            <NuxtLink to="https://signup.hive.io/" target="_blank">
                <n-button quaternary type="primary" size="small">注册</n-button>
            </NuxtLink>
        </div>
        <div mb-4>
            <n-button block type="primary" @click="onSubmit" :loading="clickFlag">
                登 录
            </n-button>
        </div>
    </n-form>
</template>

<script setup>
import {NForm,NFormItem, NInput, NButton, createDiscreteApi } from "naive-ui"
let { message } = createDiscreteApi(["message"])
definePageMeta({
  layout:"logintem"
})

const formRef = ref(null)
const form = reactive({
    username:"",
    password:"",
})
const rules = computed(()=>{
    return {
        username:[{
            required: true,
            message: '用户名必填！',
            trigger: ["blur"]
        }],
        password:[{
            required: true,
            message:"密码必填！"
        }]
    }
})
const clickFlag = ref(false)

const onSubmit = async ()=>{
    await formRef.value.validate()  //表格验证
    clickFlag.value = true

    let body = {
      username: form.username,
      password: form.password
    }
    const { data, pending, error} = await postHttp2("/api/loginhive", body)
    await sleep()
    if(error.value){
        message.error("登录失败！\n"+error.value, { duration: 5e3 })
        clickFlag.value = false
    } else {
        // console.log(556, "loigin", data.value, "error", error.value)
        let user = useCookie('user', {maxAge: 60 * 60 * 24 * 30})  //30天
        user.value = data.value
        message.success("登录成功", { duration: 5e3 })
        navigateTo("/user/info")
    }
}
</script>