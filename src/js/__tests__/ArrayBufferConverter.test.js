import ArrayBufferConverter from "../ArrayBufferConverter";

test.each([
    [
        getBuffer("Hello, World!"), "Hello, World!",
    ],
    [
        getBuffer("Привет, Мир!"), "Привет, Мир!",
    ],
    [
        getBuffer(""), "",
    ]
])('testing convert buffer to string', (buffer, expected) => {
    const converter = new ArrayBufferConverter();
    converter.load(buffer);
    expect(converter.toString()).toBe(expected);
});

test('testing not loaded buffer', () => {
    const converter = new ArrayBufferConverter();
    expect(() => converter.toString()).toThrow(new Error('Buffer is not loaded'));
});

function getBuffer(str) {
    const buffer = new ArrayBuffer(str.length * 2);
    const bufferView = new Uint16Array(buffer);

    for (let i = 0; i < str.length; i++) {
        bufferView[i] = str.charCodeAt(i);
    }
    
    return buffer
}
