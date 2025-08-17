const hiveX = hiveNode()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
   
  let result = await hiveX.broadcast.commentAsync(
    body.wif, 
    body.parentAuthor, 
    body.parentPermlink, 
    body.author, 
    body.permlink, 
    body.title, 
    body.body, 
    body.jsonMetadata)
  // console.log(5663, "post", result)
  return {
    result
  }
})