const hiveX = hiveNode()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  async function getAllReplies(author, permlink, res=[]) {
    let replies = await hiveX.api.getContentRepliesAsync(author, permlink)
    let children = []
    replies.forEach(item => {
      res.push(item)
      if(item.children > 0){
        //把得到的子数据塞进 .child 中
        children.push(getAllReplies(item.author, item.permlink, item.child=[]))
      }
    })
    await Promise.all(children)
    return res
  }

  let result = await getAllReplies(body.author, body.permlink)
  // console.log(789, "all reply", result)
  
  return {
    result
  }
})