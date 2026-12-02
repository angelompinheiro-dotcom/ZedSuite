# BMW and MultiMap integration

- https://github.com/PCTestAdmin/ECU-Studio-AI — GPL-3.0; evaluate BMW EDC16C31/C35 and EDC17CP09 detection against matching reference definitions before porting.
- https://github.com/v-arapidis/openremap-core — MIT; evaluate offline identification and candidate maps.
- https://github.com/sostisoft/ecu-definitions — individual definition licenses must be checked before redistribution; do not assume matching firmware.
- https://client.tangentmotorsport.com/apps/tool/edc15p/ — commercial 512 KiB pedal/cruise mapswitch service; not redistributable patch source.

Release criteria: exact firmware identity, independent checksum verification, reproducible binary tests, bench validation for executable patches. No automatic stage or multimap support claim until these pass.
