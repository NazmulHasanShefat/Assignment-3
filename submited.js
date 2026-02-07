//Problem-01: New Price for Eid Sale

function newPrice(currentPrice, discount) {

    let new_price = null;

    if (typeof currentPrice === "number" && typeof discount === "number") {

        if (discount > 0 && discount < 100) {

            const total_discount = (currentPrice * discount) / 100;

            new_price = (currentPrice - total_discount).toFixed(3);

        } else {

            new_price = "Invalid"

        }

    } else {

        new_price = "Invalid";

    }

    return new_price;

}

//Problem-02: OTP Validation for Zapshift

function validOtp(otp) {

    let otp_status = false;

    if (typeof otp === "string") {

        if (otp.startsWith("ph-") && otp.length === 8) {

            otp_status = true

        } else {

            otp_status = false

        }

    } else {

        otp_status = "Invalid";

    }

    return otp_status;

}

//Problem-03: BCS Final Score Calculator

function finalScore(omr) {

    let total_mark = 0;

    let omr_total = 0;

    if (typeof omr === "object") {

        for (const markSheet in omr) {

            omr_total += omr[markSheet];

        }

        if (omr_total === 100) {

            const total = omr["right"] - (omr["wrong"] / 2);

            total_mark = Math.round(total);

        } else {

            total_mark = "Invalid";

        }

    } else {

        total_mark = "Invalid";

    }

    return total_mark;

}

//Problem-04: Upcoming Gono Vote

function gonoVote(vote) {

    let result = false;

    const ha = [];

    const na = [];

    if (Array.isArray(vote)) {

        for (const myVote of vote) {

            if (myVote.includes("ha")) {

                ha.push(myVote);

            } else {

                na.push(myVote);

            }

        }

        if (ha.length > na.length) {

            result = true;

        } else if (ha.length === na.length) {

            result = "equal";

        } else {

            result = false;

        }

    } else {

        result = "Invalid";

    }

    return result;

}

//Problem-05: Text Analyzer for an AI Company

function analyzeText(text) {

    let longwords = "";

    let token = 0;

    if (typeof text === "string") {

        if (text !== "") {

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

        } else {

            return "Invalid";

        }

    } else {

        return "Invalid";

    }

}


console.log(analyzeText("this is a programing hero"));
console.log(gonoVote(["ha","na","ha","na"]));
console.log(finalScore({ right: 67, wrong: 23, skip: 10 }));
console.log(validOtp("ph-01212"));
console.log(newPrice(300,99));