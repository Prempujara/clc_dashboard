type Props = {
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: any) => void;
};

export default function InputField({
  type,
  placeholder,
  value,
  onChange,
}: Props) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 focus:border-purple-500 outline-none transition"
    />
  );
}