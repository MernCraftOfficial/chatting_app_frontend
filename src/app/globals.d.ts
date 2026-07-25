// globals.d.ts
declare module "*.css" {
  const content: string;
  export default content;
}

// For CSS Modules (recommended in professional projects)
declare module "*.module.css" {
  const classes: { readonly [key: string]: string };
  export default classes;
}

// Optional: Other common assets
declare module "*.scss" {
  const content: string;
  export default content;
}

declare module "*.svg" {
  const content: React.FunctionComponent<React.SVGAttributes<SVGElement>>;
  export default content;
}
