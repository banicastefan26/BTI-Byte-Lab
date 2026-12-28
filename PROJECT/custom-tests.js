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
    },
    {
        label: 'A: two 1 bits',
        input: 3,
        operation: 'parity-even',
        expected: 0
    },
    {
        label: 'A: three 1 bits',
        input: 7,
        operation: 'parity-even',
        expected: 1
    },
    {
        label: 'Reject 256',
        input: '256',
        operation: 'parse-error',
        expected: 'ERROR'
    }
];