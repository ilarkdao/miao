const hiveX = hiveNode()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  async function getAuthorReplies(author, limit){
    //获取对作者的最新评论
    let replies = []
    let res = await hiveX.api.getAccountHistoryAsync(author, -1, limit)
    res.forEach(item => {
      if(item[1].op[0] == "comment" & item[1].op[1].parent_author == author){
        replies.push(item)
      }
    })
    // console.log(566, replies)
    return replies
  }
  // rivalhw  body.author
  let result = await getAuthorReplies(body.author, body.limit)
  // console.log(8996, "author reply", result)
  
  return {
    result
  }
})