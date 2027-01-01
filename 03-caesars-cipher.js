function rot13(str) {
    const input = str.toUpperCase();
    // Tabel pemetaan ROT13: setiap huruf digeser 13 posisi dalam alfabet
    const normal = [
        'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
        'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
    ];
    const converted = [
        'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
        'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    ];
    const result = [];

    for (const char of input.split('')) {
        const idx = normal.indexOf(char);
        if (idx === -1) {
            result.push(char);
        } else {
            result.push(converted[idx]);
        }
    }
    return result.join('');
}

console.log(rot13('SERR PBQR PNZC!'));
