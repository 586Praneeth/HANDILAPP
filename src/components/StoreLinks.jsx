import { FaApple } from "react-icons/fa";

const storeLinks = [
  {
    label: "App Store",
    href: "https://apps.apple.com/us/app/handil/id6827460423",
    icon: <FaApple aria-hidden="true" className="h-5 w-5 text-black" />,
  },
  {
    label: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.handil.chatapp",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
        <path fill="#4285F4" d="M3 2v20l10-10Z" />
        <path fill="#34A853" d="M3 2l14 6-4 4Z" />
        <path fill="#FBBC04" d="M17 8l5 3a1.2 1.2 0 0 1 0 2l-5 3-4-4Z" />
        <path fill="#EA4335" d="M3 22l14-6-4-4Z" />
      </svg>
    ),
  },
];

export default function StoreLinks({ onClick }) {
  return storeLinks.map(({ label, href, icon }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
    >
      {icon}
      {label}
    </a>
  ));
}
