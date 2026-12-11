import AzureOriginal from "devicons-react/icons/AzureOriginal";
import CsharpOriginal from "devicons-react/icons/CsharpOriginal";
import GithubOriginal from "devicons-react/icons/GithubOriginal";
import ReactOriginal from "devicons-react/icons/ReactOriginal";

const icons = {
  csharp: CsharpOriginal,
  react: ReactOriginal,
  azure: AzureOriginal,
  github: GithubOriginal,
};

export default function BrandIcon({ name, className }) {
  const Icon = icons[name];

  return <Icon aria-hidden="true" className={className} focusable="false" />;
}
