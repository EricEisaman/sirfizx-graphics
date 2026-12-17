import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const repoRoot = process.cwd();

const defaults = {
  site: {
    domain: "ericeisaman.github.io",
    url: "https://ericeisaman.github.io/sirfizx-graphics/",
  },
  author: {
    firstName: "Eric",
    lastName: "Eisaman",
    fullName: "Eric Eisaman",
    shortName: "Eric",
    jobTitle: "Engineering, Honors Physics, STEM Electronics and Robotics, and Computer Game Development Teacher",
  },
  location: {
    countryName: "United States",
    countryCode: "US",
    timezone: "America/New_York",
  },
  links: {
    github: "https://github.com/EricEisaman",
    linkedin: "https://www.linkedin.com/in/eisaman/",
    medium: "",
    email: "",
  },
  highlightedCountries: ["USA"],
};

function toCsvArray(value) {
  if (!value?.trim()) return [];
  return value
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
}

function generateSiteConfigFile(siteConfig) {
  const config = JSON.stringify(siteConfig, null, 2)
    .replace(
      `"domain": ${JSON.stringify(siteConfig.site.domain)}`,
      '"domain": DOMAIN',
    )
    .replace(
      '"highlightedCountries": []',
      '"highlightedCountries": [] as string[]',
    );
  return `export const DOMAIN = ${JSON.stringify(siteConfig.site.domain)};\n\nexport const SITE = ${config};\n`;
}

async function updateDotEnv(envPath, updates) {
  let current = "";
  if (existsSync(envPath)) current = await readFile(envPath, "utf8");

  const lines = current.length ? current.split(/\r?\n/) : [];
  const seen = new Set();

  const updatedLines = lines.map((line) => {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (!m) return line;

    const key = m[1];
    if (!(key in updates)) return line;

    seen.add(key);
    return `${key}=${updates[key]}`;
  });

  for (const [key, value] of Object.entries(updates)) {
    if (!seen.has(key)) updatedLines.push(`${key}=${value}`);
  }

  await writeFile(
    envPath,
    updatedLines.filter((l) => l !== undefined).join("\n") + "\n",
    "utf8",
  );
}

async function main() {
  const r = readline.createInterface({ input, output });
  const askOnce = async (q, defaultValue) => {
    const prompt = defaultValue ? `${q} [${defaultValue}]: ` : `${q}: `;
    const answer = (await r.question(prompt)).trim();
    return answer.length ? answer : defaultValue;
  };

  const domain = await askOnce("Site domain", defaults.site.domain);
  const siteUrl = await askOnce(
    "Site URL (used for sitemap/robots)",
    defaults.site.url,
  );
  const fullName = await askOnce("Author full name", defaults.author.fullName);
  const firstName = await askOnce(
    "Author first name",
    defaults.author.firstName,
  );
  const lastName = await askOnce("Author last name", defaults.author.lastName);
  const jobTitle = await askOnce(
    "Job title (schema + card title)",
    defaults.author.jobTitle,
  );
  const countryName = await askOnce(
    "Country name",
    defaults.location.countryName,
  );
  const countryCode = await askOnce(
    "Country code (2 letters)",
    defaults.location.countryCode,
  );
  const timezone = await askOnce("Timezone (IANA)", defaults.location.timezone);
  const email = await askOnce("Contact email", defaults.links.email);

  const github = await askOnce("GitHub URL", defaults.links.github);
  const linkedin = await askOnce("LinkedIn URL", defaults.links.linkedin);
  const medium = await askOnce("Medium URL", defaults.links.medium);


  const highlightedCountriesCsv = await askOnce(
    "Highlighted countries (ISO3 codes, comma-separated)",
    defaults.highlightedCountries.join(", "),
  );

  const siteConfig = {
    site: { domain, url: siteUrl },
    author: {
      firstName,
      lastName,
      fullName,
      shortName: firstName,
      jobTitle,
    },
    location: {
      countryName,
      countryCode,
      timezone,
    },
    links: {
      github,
      linkedin,
      medium,
      email,
    },
    highlightedCountries: toCsvArray(highlightedCountriesCsv),
  };

  const siteConfigPath = path.join(repoRoot, "src", "site-config.ts");
  await writeFile(siteConfigPath, generateSiteConfigFile(siteConfig), "utf8");

  const envPath = path.join(repoRoot, ".env");
  await updateDotEnv(envPath, { SITE_URL: siteUrl });

  r.close();

  // eslint-disable-next-line no-console
  console.log("Setup complete.");
  // eslint-disable-next-line no-console
  console.log("Next: run `pnpm dev`.");
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
