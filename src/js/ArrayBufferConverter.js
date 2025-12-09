export default class ArrayBufferConverter {
    constructor() {
        this.buffer = null;
    }

    load(buffer) {
        this.buffer = buffer;
    }

    toString() {
        if (!this.buffer) {
            throw new Error("Buffer is not loaded");
        }
        return String.fromCharCode(...new Uint16Array(this.buffer));
    }
}
