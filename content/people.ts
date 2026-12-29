export type Person = {
  name: string;
  role: string;
  details: { label: string; value: string }[];
  email: string;
  photo: { src: string; width: number; height: number };
};

export const people: Person[] = [
  {
    name: "CA M M Ansari",
    role: "Chartered Accountant (ACA), Founder and Proprietor",
    details: [
      { label: "ICAI membership no.", value: "455875" },
      { label: "Year of qualification", value: "2020" },
    ],
    email: "moin@cammassociates.in",
    photo: { src: "/people/mm-ansari-portrait.jpg", width: 800, height: 1000 },
  },
  {
    name: "Altamash Mahfuz",
    role: "Executive Accountant and Audit Manager",
    details: [{ label: "Area of experience", value: "Accounting, audit, GST and taxation" }],
    email: "altamash.m@cammassociates.in",
    photo: { src: "/people/altamash-mahfuz.jpg", width: 800, height: 1000 },
  },
];
