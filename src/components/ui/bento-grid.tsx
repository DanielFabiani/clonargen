import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: string | StaticImageData;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "group/bento relative row-span-1 flex flex-col justify-between rounded-xl border border-transparent bg-white p-4 shadow-sm shadow-input transition duration-300 hover:shadow-xl dark:border-primary/[0.4] dark:bg-card/50",
        className,
      )}
    >
      {header && (
        <Image
          src={header}
          alt={typeof title === "string" ? title : ""}
          width={300}
          height={100}
          className="absolute left-0 top-0 -z-50 h-full w-full rounded-xl object-cover object-center opacity-60 transition duration-300 group-hover/bento:opacity-20"
        />
      )}
      <div
        className={cn(
          "flex h-full flex-col justify-start transition duration-200 group-hover/bento:translate-x-2",
        )}
      >
        <div className="flex h-[90px] flex-col">
          {icon}
          <h2 className="mt-2 font-sans text-xl font-bold text-neutral-600 dark:text-secondary-foreground">
            {title}
          </h2>
        </div>
        <div className="text-start font-sans text-sm font-normal text-neutral-600 dark:text-foreground">
          {description}
        </div>
      </div>
    </div>
  );
};
