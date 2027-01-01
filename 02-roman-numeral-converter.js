function convertToRoman(num) {
    const lookup = [
        ['M', 1000],
        ['CM', 900],
        ['D', 500],
        ['CD', 400],
        ['C', 100],
        ['XC', 90],
        ['L', 50],
        ['XL', 40],
        ['X', 10],
        ['IX', 9],
        ['V', 5],
        ['IV', 4],
        ['I', 1],
    ];

    const roman = [];
    for (let i = 0; i < lookup.length; i++) {
        while (lookup[i][1] <= num) {
            roman.push(lookup[i][0]);
            num -= lookup[i][1];
        }
    }
    return roman.join('');
}

console.log(convertToRoman(36));
