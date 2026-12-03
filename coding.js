function reverseStr(str){
    let input = str;
    let splitted = input.split("");
    splitted = splitted.reverse();
    let reversed = splitted.join('');
    console.log(reversed);
}
reverseStr("hello");


//  reverse string

function rev(str){
    let res = str.split("").reverse().join('');
    console.log(res)
}
rev("hello world");