export interface Country {
  name: string;
  flag: string;
  flags: {
    png: string;
    svg: string;
  };
  alpha2Code: string;
}