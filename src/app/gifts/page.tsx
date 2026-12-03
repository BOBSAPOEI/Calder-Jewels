import { Suspense } from "react";
import GiftGuide from "./GiftGuide";

export const metadata = {
  title: "Panduan Hadiah",
  description: "Temukan hadiah perhiasan berdasarkan momen dan budget — dikirim dalam kotak hadiah Calder.",
};

export default function GiftsPage() {
  return (
    <Suspense fallback={null}>
      <GiftGuide />
    </Suspense>
  );
}
