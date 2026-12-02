# M&MGarage ECU Studio — BMW expansion

Target families (not implemented or validated): EDC15C4, EDC16C31/C35/CP35, EDC17C06/CP02/CP09/C41/C50/C56/CP45, MD1CS001/CP002, MS41/MS42/MS43, MSD80/MSD81, MEVD17, MG1.

## Implementation
Preserve the VAG detector. Add manufacturer-specific identification and map definitions, keyed by exact hardware/software and image layout. Import licensed XDF/CSV definitions using existing importers. Require verified offsets, axis lengths, scaling, units, byte order, and bounds. Preserve original bytes and export separately. Never claim checksum support without known-answer tests. MultiMap requires separate validated firmware-specific routines.

## References
- https://eliteecufiles.com/?section=editor — proprietary editor, functional reference only.
- https://github.com/Tixaro/Bimmer-ecu-analyzer — GPL-3.0-or-later, MS41 focused; review code and attribution before reuse.

## Acceptance
For each software version: known original BIN and licensed map definitions, expected identification and map locations, round-trip edits, checksum known-answer tests, unchanged bytes outside intended regions. No automatic patch or export eligibility based on family name alone.
