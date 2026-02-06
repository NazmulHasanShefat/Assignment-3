function finalScore(omr) {
    let total_mark = 0;
    let omr_total = 0;
    if(typeof omr === "object"){
        for (const markSheet in omr) {
            omr_total += omr[markSheet];
        }
        if (omr_total === 100) {
           const total = omr["right"] - (omr["wrong"] / 2);
           total_mark = Math.round(total);
        }else{
            total_mark = "Invalid";
        }
    }else{
        total_mark = "Invalid";
    }
    return total_mark;
}

const output = finalScore({ right: 67, wrong: 23, skip: 10 });
console.log(output);