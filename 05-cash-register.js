function checkCashRegister(price, cash, cid) {
    // Pembulatan 2 desimal mencegah galat presisi floating-point pada perhitungan mata uang
    let change = Number((cash - price).toFixed(2));
    const result = {
        status: '',
        change: [],
    };

    const sumCid = Number(cid.reduce((total, item) => total + item[1], 0).toFixed(2));

    if (change === sumCid) {
        result.status = 'CLOSED';
        result.change = cid;
        return result;
    } else if (change > sumCid) {
        result.status = 'INSUFFICIENT_FUNDS';
        return result;
    }

    const denominations = [
        ['ONE HUNDRED', 100.0],
        ['TWENTY', 20.0],
        ['TEN', 10.0],
        ['FIVE', 5.0],
        ['ONE', 1.0],
        ['QUARTER', 0.25],
        ['DIME', 0.1],
        ['NICKEL', 0.05],
        ['PENNY', 0.01],
    ];
    const changeList = [];
    const reversedCid = [...cid].reverse();

    reversedCid.forEach((item, index) => {
        const unitName = item[0];
        let available = item[1];
        let amount = 0;
        const unitValue = denominations[index][1];

        while (change >= unitValue && available > 0) {
            available = Number((available - unitValue).toFixed(2));
            change = Number((change - unitValue).toFixed(2));
            amount = Number((amount + unitValue).toFixed(2));
        }

        if (amount > 0) {
            changeList.push([unitName, amount]);
        }
    });

    if (change > 0) {
        result.status = 'INSUFFICIENT_FUNDS';
        return result;
    }

    result.status = 'OPEN';
    result.change = changeList;
    return result;
}

console.log(
    checkCashRegister(3.26, 100, [
        ['PENNY', 1.01],
        ['NICKEL', 2.05],
        ['DIME', 3.1],
        ['QUARTER', 4.25],
        ['ONE', 90],
        ['FIVE', 55],
        ['TEN', 20],
        ['TWENTY', 60],
        ['ONE HUNDRED', 100],
    ]),
);
