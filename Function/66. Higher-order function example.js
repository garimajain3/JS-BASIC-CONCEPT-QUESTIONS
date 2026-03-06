function higher_order(value , inner_order){
    return inner_order(value)
}

function inner_order(vals){
    return vals*vals
}

console.log(higher_order(5,inner_order))