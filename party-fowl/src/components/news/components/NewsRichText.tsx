type NewsRichTextProps = {
  content: string;
};

export default function NewsRichText({ content }: NewsRichTextProps) {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-6 text-sm leading-relaxed text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
      <p>{content}</p>
    </section>
  );
}
