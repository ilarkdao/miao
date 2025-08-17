const hiveX = hiveNode()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  let result = await hiveX.api.getContentAsync(body.author, body.permlink)
  // console.log(5663, "one post:", result)
  return {
    result
  }
})