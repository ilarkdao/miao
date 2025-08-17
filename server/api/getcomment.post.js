const hiveX = hiveNode()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  let author = body.author
  let limit = body.limit
  let query = { limit: limit, start_author: author, start_permlink: ""}
  let result =  await hiveX.api.getDiscussionsByCommentsAsync(query)
  // console.log(265, result)

  return {
    result
  }
})