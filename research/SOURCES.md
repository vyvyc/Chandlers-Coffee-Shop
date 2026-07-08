# Sources for Chandlers Coffee Shop

This is a speculative redesign/demo site. Confirm all opening hours, current menu details, commercial image permissions, and ownership details with the business before using it as an official site.

## Core Business Details

- English Riviera listing: https://www.englishriviera.co.uk/food-and-drink/chandlers-coffee-shop-paignton-p2148003
- Listed public phone: `01803 550900`
- Listed public email for outreach: `linda.wakeling@hotmail.co.uk`
- Listed address: `22A Torbay Road, Paignton, Devon, TQ4 6AF`
- English Riviera coordinates from page metadata: `50.4341316223145, -3.56312990188599`

## Food Hygiene Record

- Food Standards Agency page: https://ratings.food.gov.uk/business/1826159
- API endpoint used for verification: https://api.ratings.food.gov.uk/Establishments/1826159
- FHRSID: `1826159`
- Business record name: `Miller-Studdy, Stuart`
- Address on FSA record: `Chandlers Cafe 22a Torbay Road Paignton`
- Rating: `5`
- Rating date: `2026-03-30`

## Image Generation

The current website images were regenerated with the requested image-generation channel for a high-end commercial photography treatment. Prompt files are stored in `prompts/`.

- `assets/chandlers-hero.jpg` from `prompts/chandlers-hero.prompt.txt`
- `assets/chandlers-food.jpg` from `prompts/chandlers-food.prompt.txt`
- `assets/chandlers-interior.jpg` from `prompts/chandlers-interior.prompt.txt`
- `assets/chandlers-cream-tea.jpg` from `prompts/chandlers-cream-tea.prompt.txt`
- `assets/chandlers-table.jpg` from `prompts/chandlers-table.prompt.txt`
- Earlier public listing downloads are retained in `raw-assets/` only for traceability and visual context.

## Content Assumptions

- The site describes Chandlers as a family-run licensed cafe because that wording appears in public listing metadata.
- The page avoids publishing a fixed weekly opening table because the public sources checked were stronger for address/phone/menu type than for verified same-day hours.
- The Google Maps embed and "Open Google Maps" links use the public address query rather than a private map key.
