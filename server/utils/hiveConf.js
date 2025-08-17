import hive from '@hiveio/hive-js'

//初始化hive节点
const hiveConNode = 'https://api.openhive.network'
// const hiveConNode = 'https://rpc.mahdiyari.info'
// const hiveConNode = 'https://api.hive.blog'  
hive.api.setOptions({ url: hiveConNode})

export function hiveNode() {
  return hive
}