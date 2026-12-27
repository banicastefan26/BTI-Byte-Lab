
globalThis.CustomTests = [
    {
        label: 'Example / Exemplu: binary 255',
        input: 255,
        operation: 'binary',
        expected: '11111111'
    },
    {
        label: 'Hexadecimal 15',
        input: 15,
        operation: 'hex',
        expected: '0F'
    },
    {
        label: 'Signed interpretation boundary',
        input: 128,
        operation: 'signed',
        expected: -128
    }
];