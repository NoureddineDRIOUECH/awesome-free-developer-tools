export interface ToolDefinition {
  id: string;
  title: string;
  description: string;
  category: ToolCategory;
  icon: string;
  metaTitle?: string;
  metaDescription: string;
  keywords: string[];
  relatedTools: string[];
}

export type ToolCategory =
  | "formatters"
  | "encoders"
  | "generators"
  | "converters"
  | "text"
  | "images"
  | "security"
  | "web";

export interface ToolCategoryInfo {
  id: ToolCategory;
  name: string;
  description: string;
  icon: string;
}

export const categories: ToolCategoryInfo[] = [
  {
    id: "formatters",
    name: "Formatters",
    description: "Format and beautify your code and data",
    icon: "format_align_left",
  },
  {
    id: "encoders",
    name: "Encoders & Decoders",
    description: "Encode and decode data in various formats",
    icon: "lock",
  },
  {
    id: "generators",
    name: "Generators",
    description: "Generate passwords, UUIDs, and more",
    icon: "auto_awesome",
  },
  {
    id: "converters",
    name: "Converters",
    description: "Convert between different formats and units",
    icon: "swap_horiz",
  },
  {
    id: "text",
    name: "Text Tools",
    description: "Manipulate and analyze text content",
    icon: "text_fields",
  },
  {
    id: "images",
    name: "Image Tools",
    description: "Process and convert images in your browser",
    icon: "image",
  },
  {
    id: "security",
    name: "Security",
    description: "Hash, encrypt, and analyze security data",
    icon: "shield",
  },
  {
    id: "web",
    name: "Web Tools",
    description: "Utilities for web development and debugging",
    icon: "travel_explore",
  },
];

export const tools: ToolDefinition[] = [
  {
    id: "jwt-decoder",
    title: "JWT Decoder",
    description: "Decode and inspect JWT tokens — view header, payload, and signature information instantly.",
    category: "security",
    icon: "lock",
    metaTitle: "JWT Decoder & Token Inspector — Header & Claims",
    metaDescription: "Free online JWT decoder. Decode JSON Web Tokens and inspect header, payload, and signature instantly. 100% client-side, zero data sent to any server.",
    keywords: ["jwt decoder", "jwt token decoder", "decode jwt", "jwt payload viewer", "jwt inspector"],
    relatedTools: ["base64-encoder", "json-formatter", "uuid-generator"],
  },
  {
    id: "hash-generator",
    title: "Hash Generator",
    description: "Generate MD5, SHA-1, SHA-256, and SHA-512 hashes from any text input. Fast, secure, and browser-based.",
    category: "security",
    icon: "fingerprint",
    metaTitle: "Online Hash Generator — MD5, SHA-1, SHA-256, SHA-512",
    metaDescription: "Free online cryptographic hash generator. Compute MD5, SHA-1, SHA-256, and SHA-512 hashes instantly in your browser with zero data upload.",
    keywords: ["hash generator", "md5 generator", "sha256 generator", "sha1 generator", "sha512 hash"],
    relatedTools: ["jwt-decoder", "base64-encoder", "uuid-generator"],
  },
  {
    id: "json-formatter",
    title: "JSON Formatter",
    description: "Format, validate, and beautify your JSON data with syntax highlighting and error detection.",
    category: "formatters",
    icon: "data_object",
    metaTitle: "JSON Formatter & Validator — Beautify & Minify",
    metaDescription: "Free online JSON formatter, validator, and beautifier. Pretty-print, minify, and fix JSON with syntax highlighting and instant error detection.",
    keywords: ["json formatter", "json validator", "json beautifier", "format json", "json pretty print"],
    relatedTools: ["base64-encoder", "yaml-converter", "xml-formatter"],
  },
  {
    id: "base64-encoder",
    title: "Base64 Encoder / Decoder",
    description: "Encode or decode text and files to and from Base64 format instantly.",
    category: "encoders",
    icon: "lock",
    metaTitle: "Base64 Encoder & Decoder — Text & File Converter",
    metaDescription: "Free online Base64 encoder and decoder. Convert text, images, and files to and from Base64 encoding. 100% client-side and completely private.",
    keywords: ["base64 encoder", "base64 decoder", "base64 encode", "base64 decode", "base64 converter"],
    relatedTools: ["json-formatter", "url-encoder", "html-entities"],
  },
  {
    id: "url-encoder",
    title: "URL Encoder / Decoder",
    description: "Encode or decode URLs and query parameters for proper web transmission.",
    category: "encoders",
    icon: "link",
    metaTitle: "URL Encoder & Decoder — Percent-Encoding Online",
    metaDescription: "Free online URL encoder and decoder. Encode and decode query parameters, URIs, and special characters safely in your browser.",
    keywords: ["url encoder", "url decoder", "url encode", "url decode", "percent encoding"],
    relatedTools: ["base64-encoder", "html-entities", "json-formatter"],
  },
  {
    id: "html-entities",
    title: "HTML Entities Encoder",
    description: "Convert special characters to HTML entities and vice versa for safe web rendering.",
    category: "encoders",
    icon: "code",
    metaTitle: "HTML Entities Encoder & Decoder — Escape Characters",
    metaDescription: "Free online HTML entities encoder and decoder. Convert special characters to HTML entities and escape code to prevent XSS vulnerabilities.",
    keywords: ["html entities", "html encoder", "html escape", "html unescape", "special characters"],
    relatedTools: ["url-encoder", "base64-encoder", "markdown-preview"],
  },
  {
    id: "password-generator",
    title: "Password Generator",
    description: "Generate strong, secure passwords with customizable length and character sets.",
    category: "generators",
    icon: "vpn_key",
    metaTitle: "Strong Random Password Generator — Free & Secure",
    metaDescription: "Free online strong random password generator. Create secure passwords with custom length, symbols, and numbers using Web Crypto API. 100% private.",
    keywords: ["password generator", "secure password", "random password", "strong password", "password creator"],
    relatedTools: ["uuid-generator", "base64-encoder", "lorem-ipsum"],
  },
  {
    id: "uuid-generator",
    title: "UUID Generator",
    description: "Generate UUID v4 identifiers for databases, APIs, and distributed systems.",
    category: "generators",
    icon: "tag",
    metaTitle: "UUID Generator — Bulk Random UUID v4 & GUID Online",
    metaDescription: "Free online UUID generator. Generate bulk random RFC 4122 UUID v4 identifiers and GUIDs instantly in your browser with zero server requests.",
    keywords: ["uuid generator", "uuid v4", "generate uuid", "guid generator", "unique id"],
    relatedTools: ["password-generator", "json-formatter", "base64-encoder"],
  },
  {
    id: "lorem-ipsum",
    title: "Lorem Ipsum Generator",
    description: "Generate placeholder text for your designs, mockups, and layouts.",
    category: "generators",
    icon: "article",
    metaTitle: "Lorem Ipsum Generator — Dummy Placeholder Text",
    metaDescription: "Free online Lorem Ipsum generator. Create placeholder dummy text by paragraphs, sentences, or words for your designs, mockups, and wireframes.",
    keywords: ["lorem ipsum", "placeholder text", "dummy text", "text generator", "filler text"],
    relatedTools: ["password-generator", "uuid-generator", "case-converter"],
  },
  {
    id: "yaml-converter",
    title: "YAML to JSON Converter",
    description: "Convert YAML data to JSON format and vice versa with live preview.",
    category: "converters",
    icon: "swap_horiz",
    metaTitle: "YAML to JSON & JSON to YAML Converter Online",
    metaDescription: "Free online YAML to JSON and JSON to YAML converter. Convert between formats with syntax highlighting and instant validation. 100% client-side.",
    keywords: ["yaml to json", "json to yaml", "yaml converter", "yaml formatter", "yaml validator"],
    relatedTools: ["json-formatter", "xml-formatter", "sql-formatter"],
  },
  {
    id: "color-converter",
    title: "Color Converter",
    description: "Convert between HEX, RGB, HSL, and named CSS colors with live preview.",
    category: "converters",
    icon: "palette",
    metaTitle: "Color Converter — HEX, RGB, HSL & HSV Online Picker",
    metaDescription: "Free online color converter and picker. Convert between HEX, RGB, HSL, and HSV color formats with live preview and CSS color codes.",
    keywords: ["color converter", "hex to rgb", "rgb to hex", "color picker", "hex color converter"],
    relatedTools: ["image-converter", "json-formatter", "case-converter"],
  },
  {
    id: "case-converter",
    title: "Case Converter",
    description: "Convert text between camelCase, snake_case, kebab-case, and more.",
    category: "text",
    icon: "text_fields",
    metaTitle: "Text Case Converter — camelCase, snake_case, UPPER",
    metaDescription: "Free online text case converter. Convert text between camelCase, PascalCase, snake_case, kebab-case, UPPERCASE, and lowercase instantly.",
    keywords: ["case converter", "camel case", "snake case", "kebab case", "text converter"],
    relatedTools: ["json-formatter", "markdown-preview", "text-diff"],
  },
  {
    id: "markdown-preview",
    title: "Markdown Preview",
    description: "Write and preview Markdown in real-time with syntax highlighting and HTML output.",
    category: "text",
    icon: "description",
    metaTitle: "Live Markdown Editor & Previewer Online with HTML",
    metaDescription: "Free online Markdown previewer and editor. Write Markdown with live HTML preview, syntax highlighting, and copy output. Perfect for developers and writers.",
    keywords: ["markdown preview", "markdown editor", "markdown to html", "md editor", "markdown viewer"],
    relatedTools: ["html-entities", "case-converter", "text-diff"],
  },
  {
    id: "text-diff",
    title: "Text Diff Checker",
    description: "Compare two texts side by side and highlight the differences between them.",
    category: "text",
    icon: "difference",
    metaTitle: "Text Diff Checker — Compare Two Texts Online",
    metaDescription: "Free online text diff checker. Compare two texts side-by-side and highlight additions, deletions, and changes. Perfect for code reviews and document comparison.",
    keywords: ["text diff", "diff checker", "compare text", "text comparison", "code diff"],
    relatedTools: ["json-formatter", "markdown-preview", "case-converter"],
  },
  {
    id: "image-converter",
    title: "Image Converter",
    description: "Convert images between formats using your browser's Canvas API. No uploads needed.",
    category: "images",
    icon: "image",
    metaTitle: "Image Converter — WebP, PNG, JPG In-Browser",
    metaDescription: "Free online image converter. Convert images between PNG, JPEG, WebP, and GIF formats using your browser's Canvas API. 100% client-side, no uploads.",
    keywords: ["image converter", "convert image", "png to jpg", "jpg to png", "image format converter"],
    relatedTools: ["color-converter", "base64-encoder", "json-formatter"],
  },
  {
    id: "sql-formatter",
    title: "SQL Formatter",
    description: "Format and beautify SQL queries for better readability and maintainability.",
    category: "formatters",
    icon: "storage",
    metaTitle: "SQL Formatter & Beautifier — Clean SQL Queries",
    metaDescription: "Free online SQL formatter and beautifier. Format SQL queries, procedures, and scripts with customizable indentation for better readability.",
    keywords: ["sql formatter", "sql beautifier", "format sql", "sql pretty print", "sql formatter online"],
    relatedTools: ["json-formatter", "yaml-converter", "xml-formatter"],
  },
  {
    id: "regex-tester",
    title: "Regex Tester",
    description: "Test regular expressions in real-time with match highlighting, group capture, and flag controls.",
    category: "text",
    icon: "manage_search",
    metaTitle: "Regex Tester & Debugger — JavaScript Regex",
    metaDescription: "Free online regex tester. Test regular expressions in real-time with match highlighting, group capture, and replace functionality. 100% client-side.",
    keywords: ["regex tester", "regular expression tester", "regex checker", "regex playground", "regex match test"],
    relatedTools: ["json-formatter", "case-converter", "text-diff"],
  },
  {
    id: "xml-formatter",
    title: "XML Formatter",
    description: "Format, validate, and beautify XML data with syntax highlighting.",
    category: "formatters",
    icon: "data_array",
    metaTitle: "XML Formatter & Validator — Beautify XML Online",
    metaDescription: "Free online XML formatter and validator. Beautify, minify, and validate XML data with syntax highlighting. 100% client-side processing.",
    keywords: ["xml formatter", "xml validator", "xml beautifier", "format xml", "xml pretty print"],
    relatedTools: ["json-formatter", "yaml-converter", "sql-formatter"],
  },
  {
    id: "json-to-csv",
    title: "JSON to CSV for Excel",
    description: "Convert JSON arrays into CSV files ready for Excel. Handles nested objects, arrays, and Unicode with BOM.",
    category: "converters",
    icon: "table_chart",
    metaTitle: "JSON to CSV Converter — Export Tables Online",
    metaDescription: "Free online JSON to CSV converter for Excel. Convert JSON arrays to Excel-ready CSV with BOM, proper escaping, and nested object flattening. 100% client-side.",
    keywords: ["json to csv", "json to excel", "csv converter", "json to csv excel", "convert json to csv"],
    relatedTools: ["json-formatter", "yaml-converter", "sql-formatter"],
  },
  {
    id: "px-to-rem",
    title: "CSS px to rem Converter",
    description: "Convert pixel values to rem units instantly. Includes a reference table for common values at any base font size.",
    category: "converters",
    icon: "straighten",
    metaTitle: "PX to REM Converter — CSS Units Calculator",
    metaDescription: "Free online CSS px to rem converter. Instantly convert pixel values to rem units with a reference table. Set any base font size (default 16px). 100% client-side.",
    keywords: ["px to rem", "rem converter", "css units", "px to rem converter", "rem calculator"],
    relatedTools: ["color-converter", "case-converter", "regex-tester"],
  },
  {
    id: "kubernetes-yaml-validator",
    title: "Kubernetes YAML Validator",
    description: "Validate Kubernetes YAML manifests — check pods, deployments, services, and more for correct structure and required fields.",
    category: "web",
    icon: "deployed_code",
    metaTitle: "Kubernetes YAML Validator — Check K8s Manifests",
    metaDescription: "Free online Kubernetes YAML validator. Validate K8s manifests for pods, deployments, services, configmaps, and more. Check required fields, structure, and syntax. 100% client-side.",
    keywords: ["kubernetes validator", "k8s yaml validator", "kubernetes yaml lint", "k8s manifest validator", "kubernetes config validator"],
    relatedTools: ["yaml-converter", "docker-compose-validator", "github-actions-validator"],
  },
  {
    id: "docker-compose-validator",
    title: "Docker Compose Validator",
    description: "Validate docker-compose.yml files for correct syntax, structure, and required fields like services, images, and ports.",
    category: "web",
    icon: "deployed_code",
    metaTitle: "Docker Compose Validator — Verify YAML Syntax",
    metaDescription: "Free online Docker Compose validator. Check docker-compose.yml files for correct YAML syntax, service structure, image references, port mappings, and volume configurations. 100% client-side.",
    keywords: ["docker compose validator", "docker-compose lint", "docker compose yaml validator", "docker compose check", "compose file validator"],
    relatedTools: ["kubernetes-yaml-validator", "yaml-converter", "github-actions-validator"],
  },
  {
    id: "github-actions-validator",
    title: "GitHub Actions Validator",
    description: "Validate GitHub Actions workflow YAML files — check triggers, jobs, steps, and required action syntax.",
    category: "web",
    icon: "deployed_code",
    metaTitle: "GitHub Actions Validator — Check Workflow YAML",
    metaDescription: "Free online GitHub Actions workflow validator. Validate .github/workflows YAML files for correct triggers, jobs, steps, action references, and required syntax. 100% client-side.",
    keywords: ["github actions validator", "github actions yaml", "workflow validator", "github actions lint", "ci yaml validator"],
    relatedTools: ["yaml-converter", "kubernetes-yaml-validator", "docker-compose-validator"],
  },
  {
    id: "jwt-expiration-checker",
    title: "JWT Expiration Checker",
    description: "Check when a JWT token expires. Decode JWT headers and payloads, inspect exp, iat, and other claims in real-time.",
    category: "security",
    icon: "timer",
    metaTitle: "JWT Expiration Checker — Verify Token Expiry",
    metaDescription: "Free online JWT expiration checker. Decode JWT tokens and inspect expiration (exp), issued at (iat), and other claims. Check if your token is expired or valid. 100% client-side.",
    keywords: ["jwt expiration checker", "jwt token expiry", "jwt decode", "check jwt expiration", "jwt expiry check"],
    relatedTools: ["jwt-decoder", "hash-generator", "uuid-v7-generator"],
  },
  {
    id: "uuid-v7-generator",
    title: "UUID v7 Generator",
    description: "Generate time-ordered UUID v7 identifiers. UUID v7 combines a Unix timestamp with random bits for sortable, database-friendly unique IDs.",
    category: "generators",
    icon: "tag",
    metaTitle: "UUID v7 Generator — Time-Ordered Unique IDs",
    metaDescription: "Free online UUID v7 generator. Generate time-ordered UUID v7 identifiers with embedded timestamps for sortable database keys. Copy single or batch IDs. 100% client-side.",
    keywords: ["uuid v7", "uuid v7 generator", "time-ordered uuid", "uuid7", "sortable uuid"],
    relatedTools: ["uuid-generator", "jwt-expiration-checker", "hash-generator"],
  },
  {
    id: "word-counter",
    title: "Word & Character Counter",
    description: "Count words, characters, sentences, and paragraphs in real-time as you type. Perfect for writers, students, and SEO professionals.",
    category: "text",
    icon: "numbers",
    metaTitle: "Word & Character Counter — Reading Time Calculator",
    metaDescription: "Free online word and character counter. Count words, characters (with and without spaces), sentences, paragraphs, and reading time in real-time. 100% client-side, no data uploads.",
    keywords: ["word counter", "character counter", "word count", "character count", "word count tool", "text counter"],
    relatedTools: ["case-converter", "remove-duplicate-lines", "text-diff"],
  },
  {
    id: "remove-duplicate-lines",
    title: "Remove Duplicate Lines",
    description: "Remove duplicate lines from any text, sort alphabetically or reverse, and get a clean unique list. Perfect for cleaning up lists and data.",
    category: "text",
    icon: "format_list_bulleted",
    metaTitle: "Remove Duplicate Lines — Text Deduplicator Online",
    metaDescription: "Free online tool to remove duplicate lines from text. Remove duplicates, sort alphabetically (A-Z or Z-A), trim whitespace, and ignore empty lines. 100% client-side.",
    keywords: ["remove duplicate lines", "duplicate line remover", "deduplicate text", "remove duplicate text", "unique lines"],
    relatedTools: ["case-converter", "word-counter", "text-diff"],
  },
  {
    id: "wi-fi-qr-code-generator",
    title: "Wi-Fi QR Code Generator",
    description: "Generate a QR code that smartphones scan to join your Wi-Fi instantly. Enter SSID, password, and encryption type.",
    category: "generators",
    icon: "qr_code",
    metaTitle: "Wi-Fi QR Code Generator — Connect Without Passwords",
    metaDescription: "Free online Wi-Fi QR code generator. Create a QR code for your Wi-Fi network — anyone can scan it with their phone to connect instantly. 100% client-side.",
    keywords: ["wi-fi qr code", "wifi qr code generator", "qr code wifi", "wifi qr code maker", "qr code for wifi password"],
    relatedTools: ["qr-code-generator", "password-generator", "uuid-generator"],
  },
  {
    id: "secure-wpa2-password-generator",
    title: "Secure WPA2 Password Generator",
    description: "Generate strong Wi-Fi passwords for routers — 16-20 chars, no ambiguous characters like l, 1, O, 0 that are hard to type.",
    category: "generators",
    icon: "vpn_key",
    metaTitle: "Wi-Fi Password Generator — High-Entropy WPA2/WPA3",
    metaDescription: "Free online secure Wi-Fi password generator. Create strong WPA2-compatible passwords (16-20 chars) without ambiguous characters. 100% client-side.",
    keywords: ["wpa2 password generator", "wifi password generator", "secure wifi password", "wpa2 key generator", "router password generator"],
    relatedTools: ["password-generator", "wi-fi-qr-code-generator", "uuid-generator"],
  },
  {
    id: "qr-code-generator",
    title: "QR Code Generator",
    description: "Generate QR codes instantly from any text or URL. Download as SVG. No tracking, no server uploads, pure client-side generation.",
    category: "generators",
    icon: "qr_code",
    metaTitle: "QR Code Generator — Free Custom QR Codes Online",
    metaDescription: "Free online QR code generator. Create QR codes from text or URLs instantly. Download as SVG vector graphics. 100% client-side, no tracking, no uploads.",
    keywords: ["qr code generator", "qr generator", "create qr code", "qr code maker", "free qr code"],
    relatedTools: ["password-generator", "uuid-generator", "lorem-ipsum"],
  },
  {
    id: "pdf-merger",
    title: "PDF Merger & Combiner",
    description: "Merge multiple PDF files into a single document entirely in your browser. 100% private, unlimited files, zero uploads.",
    category: "converters",
    icon: "picture_as_pdf",
    metaTitle: "PDF Merger — Merge & Combine PDF Files Online Free & Private",
    metaDescription: "Free online PDF merger. Combine multiple PDF documents into one entirely in your browser with zero server uploads, no file size limits, and 100% privacy.",
    keywords: ["pdf merger", "merge pdf", "combine pdf", "pdf joiner", "merge pdf online free", "private pdf merger"],
    relatedTools: ["pdf-splitter", "pdf-compressor", "exif-remover"],
  },
  {
    id: "exif-remover",
    title: "Photo EXIF & GPS Location Stripper",
    description: "Inspect and remove hidden EXIF metadata, camera settings, and GPS location coordinates from photos before sharing.",
    category: "images",
    icon: "no_photography",
    metaTitle: "Photo EXIF Remover — Strip GPS & Metadata from Photos Online",
    metaDescription: "Free online EXIF metadata remover. View hidden camera tags and GPS location data, then strip all metadata to download a private, clean photo. 100% client-side.",
    keywords: ["exif remover", "remove exif data", "strip metadata photo", "remove gps from photo", "photo privacy tool", "clean image metadata"],
    relatedTools: ["image-redactor", "image-converter", "pdf-merger"],
  },
  {
    id: "image-redactor",
    title: "Screenshot & Image Redactor",
    description: "Blur, pixelate, or blackout sensitive info in screenshots directly in your browser. Paste with Ctrl+V — zero uploads and automatic EXIF stripping.",
    category: "images",
    icon: "visibility_off",
    metaTitle: "Blur & Redact Sensitive Info in Screenshots Online (No Upload)",
    metaDescription: "Free client-side screenshot redactor. Paste from clipboard (Ctrl+V), blackout API keys or blur faces locally on HTML5 Canvas, and download clean PNG/JPG with EXIF stripped.",
    keywords: ["blur screenshot online", "redact image online no upload", "hide sensitive info in screenshot", "pixelate image privacy", "blackout text in photo"],
    relatedTools: ["exif-remover", "image-converter", "pdf-merger"],
  },
  {
    id: "env-converter",
    title: ".env to K8s Secret & Docker Converter",
    description: "Convert .env files into Base64 Kubernetes Secrets, ConfigMaps, Docker Compose, docker run flags, GitHub CLI commands, or sanitized .env.example files locally.",
    category: "converters",
    icon: "settings_ethernet",
    metaTitle: ".env to Kubernetes Secret YAML, Docker & GitHub Secrets Converter",
    metaDescription: "Convert .env files to Base64 Kubernetes Secret YAML, ConfigMaps, docker-compose environment blocks, gh secret set commands, or safe .env.example templates 100% in your browser.",
    keywords: ["env to kubernetes secret", "convert env to k8s secret yaml", "env to docker compose", "env to env example", "dotenv to github secrets"],
    relatedTools: ["kubernetes-yaml-validator", "docker-compose-validator", "yaml-converter"],
  },
  {
    id: "pdf-splitter",
    title: "PDF Splitter & Page Extractor",
    description: "Extract specific pages or ranges (e.g. 1-3, 5, 8-10) from any PDF entirely in your browser. 100% private, zero uploads, no watermarks.",
    category: "converters",
    icon: "content_cut",
    metaTitle: "PDF Splitter & Page Extractor — Split PDF Online Free (No Upload)",
    metaDescription: "Free client-side PDF splitter and page extractor. Extract page ranges, odd/even pages, or halves locally in your browser with zero server uploads.",
    keywords: ["pdf splitter no upload", "extract pages from pdf locally", "split pdf offline browser", "private pdf splitter", "remove pages from pdf free"],
    relatedTools: ["pdf-merger", "pdf-compressor", "image-redactor"],
  },
  {
    id: "pdf-compressor",
    title: "PDF Compressor & Optimizer",
    description: "Shrink bloated PDFs locally by rebuilding compressed object streams, removing edit history, and scrubbing metadata — 100% lossless text.",
    category: "converters",
    icon: "compress",
    metaTitle: "PDF Compressor & Optimizer — Shrink PDF Online Free (No Upload)",
    metaDescription: "Free client-side PDF compressor and metadata scrubber. Optimize PDF object streams and strip hidden author/creator tags locally in your browser with zero uploads.",
    keywords: ["compress pdf no upload", "optimize pdf locally browser", "strip pdf metadata online", "private pdf compressor", "reduce pdf size client side"],
    relatedTools: ["pdf-merger", "pdf-splitter", "images-to-pdf"],
  },
  {
    id: "images-to-pdf",
    title: "Images to PDF Converter",
    description: "Convert JPG, PNG, and WebP photos or scans into a single PDF locally in your browser. Drag to reorder, choose A4/Letter/Fit — zero uploads.",
    category: "converters",
    icon: "picture_as_pdf",
    metaTitle: "Images to PDF Converter — JPG & PNG to PDF Free (No Upload)",
    metaDescription: "Free client-side Images to PDF converter. Combine unlimited JPG, PNG, and WebP photos into a clean PDF locally in your browser with zero uploads and no watermarks.",
    keywords: ["images to pdf no upload", "jpg to pdf offline browser", "png to pdf free no watermark", "combine photos into pdf private", "convert scans to pdf"],
    relatedTools: ["pdf-merger", "pdf-compressor", "image-compressor"],
  },
  {
    id: "image-compressor",
    title: "Photo Compressor to Exact KB",
    description: "Shrink any JPG, PNG, or WebP photo under an exact KB limit (50 KB, 100 KB, 200 KB, 500 KB, 2 MB) for visa, passport, or job portals — 100% locally.",
    category: "images",
    icon: "compress",
    metaTitle: "Compress Image to Exact KB Online (100KB, 200KB, 500KB — No Upload)",
    metaDescription: "Free client-side image compressor to exact KB. Shrink photos and ID scans under 50KB, 100KB, 200KB, or 2MB locally via HTML5 Canvas with automatic EXIF stripping.",
    keywords: ["compress image to 100kb", "reduce image size to 200kb", "compress photo under 500kb no upload", "passport photo size reducer", "shrink jpg to exact kb"],
    relatedTools: ["image-redactor", "exif-remover", "images-to-pdf"],
  },
  {
    id: "invoice-generator",
    title: "Zero-Signup Invoice PDF Generator",
    description: "Create clean, watermark-free PDF invoices locally in seconds. Auto-saves your business details in your browser — no account, no cloud, 100% free.",
    category: "generators",
    icon: "receipt_long",
    metaTitle: "Free Invoice PDF Generator — No Sign-Up, No Watermark (100% Local)",
    metaDescription: "Create professional PDF invoices instantly in your browser with zero sign-up, zero watermarks, multi-currency support, tax/discount calculation, and local profile saving.",
    keywords: ["free invoice generator no sign up", "invoice pdf generator no watermark", "freelance invoice maker free", "offline invoice pdf creator", "client side invoice generator"],
    relatedTools: ["pdf-merger", "pdf-compressor", "qr-code-generator"],
  },
];

export function getToolById(id: string): ToolDefinition | undefined {
  return tools.find((t) => t.id === id);
}

export function getToolsByCategory(category: ToolCategory): ToolDefinition[] {
  return tools.filter((t) => t.category === category);
}

export function getRelatedTools(toolId: string): ToolDefinition[] {
  const tool = getToolById(toolId);
  if (!tool) return [];
  return tool.relatedTools
    .map((id) => getToolById(id))
    .filter((t): t is ToolDefinition => t !== undefined);
}

export function getCategoryInfo(id: ToolCategory): ToolCategoryInfo | undefined {
  return categories.find((c) => c.id === id);
}

const categoryRouteMap: Record<string, string> = {
  formatters: "dev", encoders: "dev", converters: "dev",
  text: "text", generators: "generate",
  images: "dev", security: "dev", web: "dev",
};

export function getToolUrl(tool: { id: string; category: string }): string {
  return `/${categoryRouteMap[tool.category] || "dev"}/${tool.id}`;
}

export function getToolCategoryPairs(): { category: ToolCategoryInfo; tools: ToolDefinition[] }[] {
  return categories
    .map((cat) => ({
      category: cat,
      tools: getToolsByCategory(cat.id),
    }))
    .filter((pair) => pair.tools.length > 0);
}
