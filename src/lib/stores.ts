export type Store = {
  id: string;
  name: string;
  city: string;
  province: string;
  address: string;
  hours: string;
  phone: string;
  isFlagship?: boolean;
};

export const STORES: Store[] = [
  {
    id: "surabaya-flagship",
    name: "Calder Jewels — Butik Utama",
    city: "Surabaya",
    province: "Jawa Timur",
    address: "Jl. Raya Darmo No. 54, Wonokromo, Surabaya",
    hours: "Sen–Sab, 10.00–20.00",
    phone: "+62 812-3456-7890",
    isFlagship: true,
  },
  {
    id: "jakarta-scbd",
    name: "Calder Jewels — SCBD",
    city: "Jakarta Selatan",
    province: "DKI Jakarta",
    address: "Jl. Jenderal Sudirman Kav. 52-53, SCBD, Jakarta Selatan",
    hours: "Sen–Min, 10.00–21.00",
    phone: "+62 812-3456-7891",
  },
  {
    id: "bandung-dago",
    name: "Calder Jewels — Dago",
    city: "Bandung",
    province: "Jawa Barat",
    address: "Jl. Ir. H. Juanda No. 88, Dago, Bandung",
    hours: "Sen–Min, 10.00–20.00",
    phone: "+62 812-3456-7892",
  },
  {
    id: "bali-seminyak",
    name: "Calder Jewels — Seminyak",
    city: "Badung",
    province: "Bali",
    address: "Jl. Kayu Aya No. 15, Seminyak, Badung",
    hours: "Sen–Min, 11.00–21.00",
    phone: "+62 812-3456-7893",
  },
  {
    id: "semarang-simpang",
    name: "Calder Jewels — Simpang Lima",
    city: "Semarang",
    province: "Jawa Tengah",
    address: "Jl. Pahlawan No. 21, Semarang",
    hours: "Sen–Sab, 10.00–19.00",
    phone: "+62 812-3456-7894",
  },
  {
    id: "makassar-panakkukang",
    name: "Calder Jewels — Panakkukang",
    city: "Makassar",
    province: "Sulawesi Selatan",
    address: "Jl. Boulevard Panakkukang No. 3, Makassar",
    hours: "Sen–Sab, 10.00–20.00",
    phone: "+62 812-3456-7895",
  },
];
