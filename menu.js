import input from "analiza-sync"
import {reques} from "./services/Data_requests.js"
import { serch } from "./services/serch.js"
import {danger} from "./services/FindDangerousPeople.js"

let flag = true
while(flag){
    let choice = input("1. Get People List \n2. Get Call Records/Transcriptions \n3. Search People by Name\n4. Search People by Age\n5. Find Dangerous People\n6. eit\n")
    switch (choice) {
        case "1":
            await reques("people")
            break;
        case "2":
            await reques("transcriptions")
            break;
        case "3":
            let name = input("serch name\n")
            await serch("name",name)
            break;
        case "4":
            let age = input("serch age\n")
            await serch("age",age)
            break;
        case "5":
            await danger()
            break;
        case "6":
            flag = false
            break;
    }
}