function gonoVote(vote){
    let result = false;
    const ha = [];
    const na = [];
    if(Array.isArray(vote)){
        for(const myVote of vote){
            if(myVote.includes("ha")){
                ha.push(myVote);
            }else{
                na.push(myVote);
            }
        }
        if(ha.length > na.length){
            result = true;
        }else if(ha.length === na.length){
            result = "equal";
        }else{
            result = false;
        }
    }else{
        result = "Invalid";
    }
    return result;
}


const output = gonoVote(["ha", "na", "ha","na","na"]);
console.log(output);