// Branch details as published on fujiwatiles.com/locations/.
export type Branch = {
  city: string;
  role: string;
  street: string;
  cityLine: string;
  phone: string;
  tel: string;
  fax: string;
  weekdays: string;
  weekdayHours: string;
  saturday: string;
  mapQuery: string;
};

export const branches: Branch[] = [
  {
    city: "Anaheim",
    role: "Corporate Office",
    street: "1804 N. Lemon St.",
    cityLine: "Anaheim, CA 92801",
    phone: "(714) 738-6011",
    tel: "7147386011",
    fax: "(714) 738-6113",
    weekdays: "Monday – Friday",
    weekdayHours: "7:00 am – 4:00 pm",
    saturday: "8:00 am – 1:00 pm",
    mapQuery: "1804 N. Lemon St, Anaheim, CA 92801",
  },
  {
    city: "Dallas",
    role: "Dallas Office",
    street: "2634 Andjon Drive",
    cityLine: "Dallas, TX 75220",
    phone: "(972) 481-1988",
    tel: "9724811988",
    fax: "(972) 481-1244",
    weekdays: "Monday – Friday",
    weekdayHours: "7:00 am – 4:00 pm",
    saturday: "8:00 am – 1:00 pm",
    mapQuery: "2634 Andjon Drive, Dallas, TX 75220",
  },
  {
    city: "Van Nuys",
    role: "Van Nuys Office",
    street: "7732 Burnet Avenue",
    cityLine: "Van Nuys, CA 91405",
    phone: "(818) 994-2439",
    tel: "8189942439",
    fax: "(818) 994-0547",
    // The live site lists Van Nuys as Mon–Thu, not Mon–Fri.
    weekdays: "Monday – Thursday",
    weekdayHours: "7:00 am – 4:00 pm",
    saturday: "8:00 am – 1:00 pm",
    mapQuery: "7732 Burnet Avenue, Van Nuys, CA 91405",
  },
];
