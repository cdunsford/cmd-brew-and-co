type Common = {
  label: string;
  name: string;
  error?: string;
  help?: string;
  className?: string;
};

const box = (invalid: boolean) =>
  "h-control w-full rounded-control bg-white px-3 text-body text-espresso-950 border-[1.5px] " +
  "placeholder:text-espresso-600 " +
  (invalid ? "border-cherry-600" : "border-sand-600 hover:border-espresso-600 focus:border-espresso-800");

function Shell({
  id,
  label,
  error,
  help,
  className = "",
  children,
}: { id: string; label: string; error?: string; help?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-small text-fg">
        {label}
      </label>
      {children}
      {help && (
        <p id={`${id}-help`} className="mt-2 text-small text-fg-muted">
          {help}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-small text-cherry-600">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, help?: string) =>
  [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

export function TextField({
  label,
  name,
  error,
  help,
  className,
  ...input
}: Common & Omit<React.ComponentProps<"input">, "name" | "className" | "id">) {
  const id = `field-${name}`;
  return (
    <Shell id={id} label={label} error={error} help={help} className={className}>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, help)}
        className={box(!!error)}
        {...input}
      />
    </Shell>
  );
}

export function SelectField({
  label,
  name,
  error,
  help,
  className,
  options,
  ...select
}: Common & { options: { value: string; label: string }[] } & Omit<
    React.ComponentProps<"select">,
    "name" | "className" | "id" | "children"
  >) {
  const id = `field-${name}`;
  return (
    <Shell id={id} label={label} error={error} help={help} className={className}>
      <div className="relative">
        <select
          id={id}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, help)}
          className={`${box(!!error)} appearance-none pe-10`}
          {...select}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute end-3 top-1/2 size-5 -translate-y-1/2 text-espresso-950"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </Shell>
  );
}
