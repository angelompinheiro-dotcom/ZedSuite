// M&MGarage MultiMap research catalog. Commercial availability is not local patch support.
export const multiMapFamilies = [
  ["Bosch", "EDC15P / P+ / VM+", "https://nortuner.es/servicio-multimapa/en/"],
  ["Bosch", "EDC15V / C", "https://ecutracer.com/en/servicios/sistema-multimapa/"],
  ["Bosch", "EDC16 BMW", "https://apstuning.eu/mapswitch"],
  ["Bosch", "EDC17 / MED17", "https://www.gt-innovation.de/wordpress/home/multimap-mapswitch/"],
  ["Bosch", "MED9 / ME17 / MG1 / MD1", "https://tangentmotorsport.com/"],
  ["Continental", "PCR2.1 / Simos 8 / 10 / 12 / 18", "https://ecutracer.com/en/servicios/sistema-multimapa/"],
  ["Continental", "Simos 19", "https://wrq-tuning.com/ecu-mapswitch-multimap/"],
  ["Siemens", "SID201–208", "https://ecutracer.com/en/servicios/sistema-multimapa/"],
  ["Delphi", "DCM6.2AP / DCM7.1 / MT86", "https://ecutracer.com/en/servicios/sistema-multimapa/"],
  ["Marelli", "MJD8F3 / 8GSF / 8GMF", "https://ecutracer.com/en/servicios/sistema-multimapa/"],
  ["Other", "Denso / Hitachi / Keihin / Kefico", "https://wrq-tuning.com/ecu-mapswitch-multimap/"],
].map(([manufacturer, family, source]) => ({
  manufacturer, family, source, status: "research-only" as const, canApply: false,
}));
