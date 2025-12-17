
import fs from "fs"

export async function danger() {
    let dangeres = {}
    let words = ["death","knife","bomb","attack"]
    let transcriptions =await new Promise((res,rej)=>{ fs.readFile("transcriptions.JSON","utf8",(err,data)=>{
            if(err){
                rej(err)
            }else{
                res(data)
            }})
        }).then((data)=>{return data}).catch((err)=>console.error(err))
    transcriptions = JSON.parse(transcriptions)
    for(let call of transcriptions){
        if(!(call.age in dangeres)){
        dangeres [call.age]=[]}
        let danger_level = 0
        for (let word of call.content.split(" ")){
            if(words.includes(word)){
                danger_level++
            }}
            if(danger_level){
        dangeres[call.age].push(danger_level)}        
    } 
    for( let age in dangeres){        
        let sum = 0;
        for (let i = 0; i < dangeres[age].length; i++) {
            sum += dangeres[age][i];
        }
        dangeres[age]=(sum / dangeres[age].length)
    }
    console.log(dangeres);
    
}
