function telephoneCheck(str) {
    // Memvalidasi format nomor telepon Amerika Serikat
    return /^(1\s?)?(\d{3}|\(\d{3}\))(([\-\s])|(\d{3}))?(\d{3}[\-\s])\d{4}|(^\d{10}$)$/.test(str);
}

console.log(telephoneCheck('555-555-5555'));
