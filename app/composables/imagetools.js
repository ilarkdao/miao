import {create} from 'ipfs-http-client'
import { Buffer } from 'buffer'

export const readFile = (file) => {
    return new Promise(resolve => {
      let reader = new FileReader()
      reader.readAsArrayBuffer(file)
      reader.onload = (event) => {
        resolve(Buffer.from(event.target.result))
      }
    })
}
 
export const upImage = async(pos, file) => {
    const ipfs = create({ host: 'ipfs.ilark.io', port: '9001', protocol: 'https' })
    const ipfs_host = "https://ipfs.ilark.io/ipfs/"
    let content = await readFile(file)
    let res = await ipfs.add(content)
    return ipfs_host+res.path
    // md.value.$img2Url(pos, ipfs_host+res.path)
}