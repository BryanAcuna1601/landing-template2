function ServiceCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <article className="h-full bg-ink p-8 transition-colors duration-300 hover:bg-ink-soft">
      <div className="flex items-start justify-between">
        <Icon aria-hidden="true" strokeWidth={1.5} className="h-8 w-8 text-primary" />
        <span className="font-display text-sm tracking-widest text-white/40">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-8 font-display text-2xl font-medium text-white">{title}</h3>
      <p className="mt-3 text-white/70">{description}</p>
    </article>
  );
}

export default ServiceCard;
