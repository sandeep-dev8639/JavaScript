function checkVow(str){
    let count = 0;
    let vowelchar = ['a','e','i','o','u'];
    str.toLowerCase().split("").forEach(x=>{
        if(vowelchar.includes(x)){
            count++;
        }
    });
    return count;
}

console.log(checkVow("sandeep"));


//  vowel count another method

function countvowel(str){
    const vowel = 'aeiou';
    let count = 0;
    for(let char of str.toLowerCase()){
        if(vowel.includes(char)){
            count++;
        }
    }
    return count;
}

console.log((countvowel("sandeepkumar")));