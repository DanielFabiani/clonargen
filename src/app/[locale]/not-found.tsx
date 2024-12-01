import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4 bg-[#111826] py-16 text-white">
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      {/* <Button variant={"link"} asChild>
        <Link href="/">Return Home</Link>
      </Button> */}
    </div>
  );
}
