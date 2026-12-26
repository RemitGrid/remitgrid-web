import { networkConfig } from "@/lib/stellar";
import messages from "@/messages/en.json";

const repos = [
  ["remitgrid-contracts", messages.contracts],
  ["remitgrid-relay", messages.relay],
  ["remitgrid-web", messages.web],
] as const;

export default function Home() {
  return (
    <main className="mx-auto max-w-160 px-4 py-10">
      <h1 className="text-3xl font-semibold">{messages.title}</h1>
      <p className="mt-2 text-lg">{messages.tagline}</p>
      <p className="mt-4 text-muted">{messages.how}</p>

      <h2 className="mt-8 border-t border-rule pt-4 text-xl font-semibold">{messages.statusHeading}</h2>
      <p className="mt-2">{messages.status}</p>
      <p className="mt-2 font-mono text-sm text-held">
        {messages.network.replace("{network}", networkConfig().name)}
      </p>

      <h2 className="mt-8 border-t border-rule pt-4 text-xl font-semibold">{messages.reposHeading}</h2>
      <ul className="mt-2">
        {repos.map(([repo, label]) => (
          <li key={repo}>
            <a className="flex min-h-11 items-center text-held underline" href={`https://github.com/RemitGrid/${repo}`}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
