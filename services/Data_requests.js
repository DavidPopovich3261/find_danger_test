import fs from "fs"


export async function reques(path) {
    try {
        let res = await fetch("https://spiestestserver.onrender.com/"+path)
        let data = await res.text()
        console.log(data);
        
        fs.writeFile(`${path.toUpperCase()}.json`,data,"utf8",(err)=>{if(err){console.error(err)}})
        console.log("The array will be imported");
            
    } catch (error) {
        console.error(error);
    }
}






