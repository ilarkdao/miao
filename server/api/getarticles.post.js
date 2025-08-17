const hiveX = hiveNode()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  let author = body.author
  let beforeDate = new Date().toISOString().split('.')[0]
  let startPermlink = body.permlink
  let limit = body.limit
  let result = await hiveX.api.getDiscussionsByAuthorBeforeDateAsync(author, startPermlink, beforeDate, limit)

  return {
    result
  }
})