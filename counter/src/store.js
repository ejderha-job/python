// Простое in-memory хранилище: значение живёт в памяти процесса
// и сбрасывается при перезапуске приложения.
let value = 0;

export const counterStore = {
  get() {
    return value;
  },
  increment() {
    value += 1;
    return value;
  },
  reset() {
    value = 0;
    return value;
  },
};
