function countchars(str){
    let counter = {};
    str.trim().split("").forEach(x=>{
        if(x !== " "){
            if(counter[x]){
                counter[x]=counter[x]+1;
            }
            else{
                counter[x]=1;
            }
        }
    });
    return counter;
}

console.log(countchars("qqertypptsxcfgviyfhrsyuyserwqeupioghwqer"));