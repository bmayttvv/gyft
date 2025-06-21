"use client";
import Quiz from "./Quiz";
import Text from "./Text";
import { useParams } from "next/navigation";

export default function Page() {
  const router = useParams();
  const slug = Array.isArray(router.slug) ? router.slug : [];

  if (slug?.[0] && slug[0] == "text") {
    return <Text />;
  } else if (slug?.[0] && slug[0] == "quiz") {
    return <Quiz />;
  } else {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-2xl">Wrong place</h1>
      </div>
    );
  }
}
