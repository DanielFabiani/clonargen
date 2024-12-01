"use client";
import { useEffect, useState, useTransition } from "react";
import { Button } from "./button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { IconCheck, IconWorld } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
];

export const LanguageToggle = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const localActive = useLocale();

  useEffect(() => {
    const nextLocale = languages.find((lang) => lang.code === localActive);
    if (nextLocale) {
      setSelectedLanguage(nextLocale);
    }
  }, [localActive]);

  const handleLanguageChange = (lang: (typeof languages)[0]) => {
    setSelectedLanguage(lang);
    const nextLocale = lang.code;
    startTransition(() => {
      router.replace(`/${nextLocale}`);
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-28">
          <IconWorld className="mr-2 h-4 w-4" />
          {selectedLanguage.name}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-28 bg-card"
        defaultValue={localActive}
      >
        {languages.map((lang) => (
          <DropdownMenuItem
            disabled={isPending}
            key={lang.code}
            onClick={() => handleLanguageChange(lang)}
            className="justify-between"
          >
            {lang.name}
            {selectedLanguage.code === lang.code && (
              <IconCheck className="h-4 w-4" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
