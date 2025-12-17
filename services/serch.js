import fs from "fs"


export async function serch(field,Search) {
    let people =await new Promise((res,rej)=>{ fs.readFile("PEOPLE.JSON","utf8",(err,data)=>{
        if(err){
            rej(err)
        }else{
            res(data)
        }})
    }).then((data)=>{return data}).catch((err)=>console.error(err))

    const found = JSON.parse(people).filter((men)=>{if(men[field] == Search){
        return true
    }})

    if(found[0] != undefined){
        console.log(found);
    }else{
        console.log("not found");
    }
}
