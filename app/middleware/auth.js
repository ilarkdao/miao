export default defineNuxtRouteMiddleware((to,from)=>{
    const user = useCookie('user')
    if(!user.value){
        // console.log(444, "请先登录！")
        return navigateTo('/login')
    }
})