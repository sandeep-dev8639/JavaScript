function palindrom(str){
    let res = str.split("").reverse().join('');
    if(str == res){
        return true;
    }
    else{
        return false;
    }
}
console.log(palindrom("racecar"));
console.log(palindrom("rrdxsf"));

// palindron

function palindrom(str){
    let res = str.split("").reverse().join('');
    return res == str;
}
console.log(palindrom("racecar"));
console.log(palindrom("rrdxsf"));

