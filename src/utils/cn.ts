import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const merge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            (value: string) =>
              /^wedid-(heading|title|body|button|label|caption)-\d+(?:-strong)?$/.test(value),
          ],
        },
      ],
    },
  },
});

export function cn(...classes: ClassValue[]) {
  return merge(clsx(classes));
}
