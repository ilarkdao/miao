const option2 = {
  method: "POST",
  headers: { 'Content-Type': 'application/json' },
}
const getOption2 = {
  method: "GET",
  headers: { 'Content-Type': 'application/json' },
}

export const postHttp2 = async (url, body) => {
  let obj = {
      ...option2,
      body
  }
  return await useFetch(url, obj)
}

export const getHttp2 = async (url) => {
  return await useFetch(url, getOption2)
}