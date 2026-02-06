function newPrice(currentPrice, discount) {
    let new_price = null;
    if(typeof currentPrice === "number" && typeof discount === "number"){
        if(discount > 0 && discount < 100){
            const total_discount = (currentPrice * discount) / 100;
            new_price = (currentPrice - total_discount).toFixed(3);
        }else{
            new_price = "Invalid"
        }
    }else{
        new_price = "Invalid";
    }
    return new_price;
}

const output = newPrice(2000, 17.17)
console.log(output);