const hiveX = hiveNode()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  let query = {tag: body.tag, limit: body.limit, start_author: body.author, start_permlink: body.permlink}
  let result = await hiveX.api.getDiscussionsByCreatedAsync(query)

  return {
    result
  }
})