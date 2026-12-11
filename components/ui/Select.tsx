type Props = {
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

export function Select({ label, placeholder, options, value, onChange }: Props) {
  return (
    <label className="block">
      <span className="mb-2 block font-bold text-ink">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-12 w-full cursor-pointer rounded-full border-2 border-transparent bg-tint px-4 text-base text-body"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
