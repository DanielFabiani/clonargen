import Image from "next/image";
import Link from "next/link";
import { Button } from "./button";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import { Separator } from "./separator";

export const Footer = () => {
  return (
    <footer className="mx-auto w-full max-w-screen-2xl px-20 py-10">
      <div className="flex w-full items-center justify-between text-sm">
        <Link
          href={"/"}
          className="flex items-center gap-2 text-sm font-semibold"
        >
          {/* <Image
            src={"/logo/logoipsum.svg"}
            className="h-8 w-8 rounded"
            alt="logo"
            width={100}
            height={100}
          /> */}
          © Clonargen Biotech.
          <span className="text-xs font-light">All rights reserved.</span>
        </Link>

        <div className="flex gap-2">
          <Button variant={"link"} asChild>
            <Link href="mailto:info@clonargen.com" target="_blank">
              <IconMail size={18} className="mr-2" /> info@clonargen.com
            </Link>
          </Button>
          <Button variant={"outline"} asChild size={"icon"}>
            <Link href={"https://www.instagram.com/"} target="_blank">
              <IconBrandInstagram size={18} />
            </Link>
          </Button>
          <Button variant={"outline"} asChild size={"icon"}>
            <Link href={"https://www.instagram.com/"} target="_blank">
              <IconBrandFacebook size={18} />
            </Link>
          </Button>
          <Button variant={"outline"} asChild size={"icon"}>
            <Link href={"https://www.instagram.com/"} target="_blank">
              <IconBrandLinkedin size={18} />
            </Link>
          </Button>
        </div>
      </div>
      <Separator orientation="horizontal" className="my-3 bg-foreground/30" />
      <div className="flex w-full items-center justify-center pt-4">
        <Link
          href={"https://danielfabiani.vercel.app/"}
          target="_blank"
          className="text-center text-xs text-foreground/50 hover:text-foreground"
        >
          Created by Daniel Fabiani, 2024
        </Link>
      </div>
    </footer>
  );
};
