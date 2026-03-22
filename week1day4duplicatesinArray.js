let num = [56, 78, 90, 23, 90, 76, 43, 56];
let duplicates = []
let clean_num = []
for(i=0; i<num.length; i++){
    if(clean_num.includes(num[i])){
        duplicates.push(num[i])
    }
else{
    clean_num.push(num[i])
}
}

console.log(clean_num)
console.log(duplicates)