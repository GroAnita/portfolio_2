import Image from "next/image";

type TechCardProps = {
  name: string;
  icon: string;
  favourite?: boolean;
};

export default function TechCard({
  name,
  icon,
  favourite = false,
}: TechCardProps) {
  // The slanted box is a ::before behind the content, so the text stays straight
  const box = favourite
    ? "before:border-2 before:border-link"
    : "before:border before:border-border odd:before:-skew-y-2 even:before:skew-y-2 hover:before:skew-y-0 hover:before:border-link";

  return (
    <li
      className={`relative isolate flex flex-col items-center gap-3 px-3 py-6 before:absolute before:inset-0 before:-z-10 before:rounded-lg before:bg-surface before:shadow-lg before:transition ${box}`}
    >
      <Image src={icon} alt="" width={64} height={64} className="size-16" />
      <span className="text-text">{name}</span>
    </li>
  );
}
