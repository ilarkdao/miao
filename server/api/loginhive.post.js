const hiveX = hiveNode()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  let account = body.username
  let privWif = body.password
  let result = await hiveX.api.getAccountsAsync([account])
  // console.log(256, result, result.length === 0)  //判断用户是否存在 
  if(result.length === 0){   
    throw createError({
      statusCode: 400,
      statusMessage: "This user does not exist.",
    })
  }

  //判断是否私钥
  let res = hiveX.auth.isWif(privWif)
  let postWif = privWif
  if(res !== true){
    //获取发贴私钥(从密码)
    let role = ["posting"]
    postWif = hiveX.auth.toWif(account, privWif, role)
  } 
  
  //公私钥是否配对
  let pubWif = result[0].posting.key_auths[0][0]
  let isvalid3 = hiveX.auth.wifIsValid(postWif, pubWif)
  if(isvalid3 === true){
    return {
      username: account,
      wif: postWif,
      avatar: `https://images.hive.blog/u/${account}/avatar`
    }
  } else {
    throw createError({
      statusCode: 401,
      statusMessage: "invalid privatekey!",
    })
  }
})