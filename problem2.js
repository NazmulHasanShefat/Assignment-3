function validOtp(otp){
    let otp_status = false;
    if(typeof otp === "string"){
        if(otp.startsWith("ph-") && otp.length === 8){
            otp_status = true
        }else{
            otp_status = false
        }
    }else{
        otp_status = "Invalid";
    }
    return otp_status;
}