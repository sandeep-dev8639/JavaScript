function removedupl(str) {
    let unique = "";
    str.split("").forEach(x => {
        if (x !== " " && !unique.includes(x)) {
            unique += x;
        }
    });
    return unique;
}

console.log(removedupl("sandeepkumar")); 
