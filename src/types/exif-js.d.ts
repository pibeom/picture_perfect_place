declare module "exif-js" {
  export function getData(
    img: HTMLImageElement,
    callback: (this: HTMLImageElement) => void
  ): void;

  export function getTag<T = unknown>(
    img: HTMLImageElement,
    tag: string
  ): T | undefined;
}
