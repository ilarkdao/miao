export const sleep = async() => {
  return new Promise(resolve => {
      // console.log(1, "start")
      setTimeout(resolve, 500)  //0.5秒
      // console.log(2, "end")
  })
}

export const formatData = (value, digit = 2) => {
  const str =
      digit != null && digit >= 0
          ? Number(value)
              .toFixed(digit)
              .toString()
          : value.toString()
  let integer = str
  let fraction = ''
  if (str.includes('.')) {
    integer = str.split('.')[0]
    fraction = '.' + str.split('.')[1]
  }
  return integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + fraction
}

export const TimesToLocal = (date) => {
  let date1 = new Date(date)
  return date1.toLocaleDateString().replace(/\//g, "-") + " " + date1.toLocaleTimeString()
}

export const formatTime = (data) => {
  return data.substring(0,10)
}

export const takeImage = (text) => {
  let reg = /!\[(.*?)\]\((.*?)\)/
  // let reg = /\!\[.*?\)/
  let a = text.match(reg)
  if(a === null){
    return 'https://ipfs.ilark.io/ipfs/QmZDbzzZRRtiXYuXJTF8DFJnDRVVBeYA1bdsL7rWGnsvCK'
  }
  return a[2]
}

export const abstractFn = (res) => {
  if(!res){
    return ''
  }else{
    let str=res.replace(/(\*\*|__)(.*?)(\*\*|__)/g,'')          //全局匹配内粗体
            .replace(/\!\[[\s\S]*?\]\([\s\S]*?\)/g,'')           //全局匹配图片
            .replace(/\([\s\S]*?\)/g,'')                              //全局匹配连接
            .replace(/<\/?.+?\/?>/g,'')                             //全局匹配内html标签
            .replace(/http.*\w/g,'')                              //全局http连接
            .replace(/(\*)(.*?)(\*)/g,'')                               //全局匹配内联代码块
            .replace(/`{1,2}[^`](.*?)`{1,2}/g,'')                       //全局匹配内联代码块
            .replace(/```([\s\S]*?)```[\s]*/g,'')                       //全局匹配代码块
            .replace(/\~\~(.*?)\~\~/g,'')                               //全局匹配删除线
            .replace(/[\s]*[-\*\+]+(.*)/g,'')                           //全局匹配无序列表
            .replace(/[\s]*[0-9]+\.(.*)/g,'')                           //全局匹配有序列表
            .replace(/(#+)(.*)/g,'')                                    //全局匹配标题
            .replace(/(>+)(.*)/g,'')                                    //全局匹配摘要
            .replace(/\r\n/g,"")                                        //全局匹配换行
            .replace(/\n/g,"")                                          //全局匹配换行
    // .replace(/\s/g,"")                                          //全局匹配空字符;
    return str.slice(0,180)
  }
}

export const getPermlink = function(){
  function randomString(length, chars) {
    let result = ''
    for (let i = length; i > 0; --i) result += chars[Math.floor(Math.random() * chars.length)]
    return result
  }
  return randomString(9, '0123456789abcdefghijklmnopqrstuvwxyz')
}
