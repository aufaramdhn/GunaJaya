export const getQuickAmounts = (totalAmt) => {
    if (!totalAmt || totalAmt === 0) return [20000, 50000, 100000];
    const amounts = [totalAmt];

    let next10 = Math.ceil((totalAmt + 1) / 10000) * 10000;
    if (next10 - totalAmt <= 10000) amounts.push(next10);

    let next50 = Math.ceil((totalAmt + 1) / 50000) * 50000;
    if (next50 !== next10 && next50 > totalAmt) amounts.push(next50);

    let next100 = Math.ceil((totalAmt + 1) / 100000) * 100000;
    if (next100 !== next50 && next100 !== next10 && next100 > totalAmt) amounts.push(next100);

    return amounts;
};
