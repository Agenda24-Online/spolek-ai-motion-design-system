# Spolek.ai Motion Design System
Lokální React + Remotion studio a interaktivní katalog, bez Adobe a bez cloudových renderovacích služeb. Vyžaduje Node.js 20+ a internet při první instalaci.
## Spuštění
1. Rozbalte ZIP a otevřete terminál v adresáři projektu.
2. `npm install`
3. `npm run dev` — katalog na adrese vypsané v terminálu.
4. `npm run studio` — Remotion Studio, kompozice Short a Wide.
5. `npm run render:short` nebo `npm run render:wide` — výstup do out/.
## Výroba videí
Editujte demo v src/scenes.jsx nebo vytvořte JSON se scénami a použijte příkaz `npx remotion render src/index.jsx Short out/video.mp4 --props=scenario.json`. Každá scéna má seconds, title, subtitle a elements (id, effect, text, color, value, start, duration; čas animace v snímcích při 30 fps). Volitelně screenshot: "assets/obrazovka.png" místo schematických prvků. Vložte vlastní snímky do public/assets a komentář MP3 tamtéž; v JSON nastavte audio na "assets/komentar.mp3". Délku scén přizpůsobte hlasu. Nepoužívejte citlivé údaje na snímcích. Export JSON v katalogu slouží jako konfigurace jednoho prvku do pole elements.
## GitHub
Nahrajte obsah složky do vlastního repozitáře. Workflow sestaví katalog; pro GitHub Pages povolte Pages / GitHub Actions. Video se renderuje lokálně, ne v placené cloudové službě.
## Vizuální identita
Zdroj: https://agenda24-online.github.io/spolek-ai-design-system/brand/ a css/main.css. Originální vodorovné logo, #F15A00 / #15171D / #FFFDF9. Fonty Manrope a Inter s lokálními systémovými fallbacky. Žádné avatary. Schematické obrazovky nejsou skutečné screenshoty. Bez placených API. Remotion má vlastní licenční podmínky; ověřte nárok na bezplatné použití pro svou organizaci.
