function longestworsinsen(str){

    let longestword ="";

    str.split(" ").forEach(x=>{
        if(longestword.length < x.length){
            longestword = x;
        }
    });

    return longestword;
}

console.log(longestworsinsen("this is the longest word in this program that is longestworsinsen"))