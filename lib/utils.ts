type ClassValue = string | number | null | undefined | false | ClassValue[] | { [key: string]: boolean | undefined | null };

export function cn(...inputs: ClassValue[]) {
  const classes: string[] = [];

  const add = (value: ClassValue) => {
    if (!value) {
      return;
    }

    if (typeof value === "string" || typeof value === "number") {
      classes.push(String(value));
      return;
    }

    if (Array.isArray(value)) {
      value.forEach(add);
      return;
    }

    Object.entries(value).forEach(([key, shouldInclude]) => {
      if (shouldInclude) {
        classes.push(key);
      }
    });
  };

  inputs.forEach(add);

  return classes.join(" ");
}
