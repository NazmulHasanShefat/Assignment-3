function analyzeText(text) {
    let longwords = "";
    let token = 0;
    if (typeof text === "string") {
        if(text !== ""){
            const cleanText = (text.trim()).split(" ");
            for (const myText of cleanText) {
                if (!myText.includes(" ")) {
                    if (longwords.length < myText.length) {
                        longwords = myText;
                    }
                    token += myText.length;
                }
            }
    
            return {
                longwords,
                token,
            }

        }else{
            return "Invalid";
        }
    }else {
        return "Invalid";
    }
}



const output = analyzeText("Keep coding keep shining");
console.log(output);