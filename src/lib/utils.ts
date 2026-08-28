/** Koşullu sınıf birleştirici — harici bağımlılık eklemeye değmeyecek kadar küçük. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
