import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourceRoot = path.resolve("public/assets/source/Imágenes");
const logoRoot = path.resolve("public/assets/source/Logos");
const outputRoot = path.resolve("public/assets/site");

const assets = [
  {
    base: logoRoot,
    source: ["Vigia.jpg"],
    output: ["brand", "vigia-logo.webp"],
    width: 600,
    height: 280,
    position: "centre",
    background: "#ffffff",
  },
  {
    source: ["Calibrador NM", "NM464-364", "VOLVO-1.jpg"],
    output: ["hero", "hero-taller-desktop.webp"],
    width: 1920,
    height: 1240,
    position: "centre",
  },
  {
    source: ["Calibrador NM", "NM464-364", "VOLVO-1.jpg"],
    output: ["hero", "hero-taller-mobile.webp"],
    width: 900,
    height: 1120,
    position: "left",
  },
  {
    source: ["Protector de Motor", "FondoPMS.jpg"],
    output: ["services", "mecanica-integral.webp"],
    width: 1200,
    height: 900,
    position: "centre",
  },
  {
    source: ["Protector de Motor", "PMSmartInstalado.jpg"],
    output: ["vigia", "sistema-instalado.webp"],
    width: 1400,
    height: 1000,
    position: "centre",
  },
  {
    source: ["Calibrador NM", "NM444", "NeumaticoConValvulaIRD.jpg"],
    output: ["services", "neumaticos.webp"],
    width: 1100,
    height: 820,
    position: "centre",
  },
  {
    source: ["GESTYA", "Camiongestya.jpg"],
    output: ["services", "gestion-flotas.webp"],
    width: 1100,
    height: 820,
    position: "centre",
  },
  {
    source: ["Calibrador NM", "NM344", "Panel_344.png"],
    output: ["catalog", "panel-nm344.webp"],
    width: 900,
    height: 700,
    position: "centre",
    background: "#f3f5f4",
  },
  {
    source: ["Calibrador NM", "NM444", "PanelNM444.png"],
    output: ["catalog", "panel-nm444.webp"],
    width: 900,
    height: 700,
    position: "centre",
    background: "#f3f5f4",
  },
  {
    source: ["Protector de Motor", "PanelLinea500.png"],
    output: ["catalog", "protector-linea500.webp"],
    width: 900,
    height: 700,
    position: "centre",
    background: "#f3f5f4",
  },
  {
    source: ["Purgador", "Purgador.png"],
    output: ["catalog", "purgador-vigia.webp"],
    width: 900,
    height: 700,
    position: "centre",
    background: "#f3f5f4",
  },
  {
    source: ["GESTYA", "PanelEcoDrive.png"],
    output: ["catalog", "gestya-ecodrive.webp"],
    width: 900,
    height: 700,
    position: "centre",
    background: "#f3f5f4",
  },
  {
    source: ["Calefactor", "Airtronic", "TableroAirtronic.png"],
    output: ["catalog", "airtronic-tablero.webp"],
    width: 900,
    height: 700,
    position: "centre",
    background: "#f3f5f4",
  },
];

for (const asset of assets) {
  const source = path.join(asset.base ?? sourceRoot, ...asset.source);
  const output = path.join(outputRoot, ...asset.output);
  await mkdir(path.dirname(output), { recursive: true });

  await sharp(source)
    .resize(asset.width, asset.height, {
      fit: asset.background ? "contain" : "cover",
      position: asset.position,
      background: asset.background,
      withoutEnlargement: false,
    })
    .webp({ quality: 82, effort: 5 })
    .toFile(output);

  console.log(`${path.relative(process.cwd(), output)} <- ${path.relative(process.cwd(), source)}`);
}
