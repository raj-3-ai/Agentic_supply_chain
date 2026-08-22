# Agentic SupplyTwin V2 — Geospatial Digital Twin (Stage 1)

## Implemented
- Replaced the ReactFlow-only center canvas with a real interactive geographic map.
- Added real Indian locations for Pune, Mumbai, Hyderabad, Bengaluru and Chennai.
- Added supplier/factory/warehouse/retailer markers with health/type popups.
- Existing simulation edges are rendered geographically and react to disruptions.
- Disrupted routes are shown in red/dashed style.
- AI-selected route is highlighted in cyan and displayed in a map strategy card.
- Search now searches places and can fly the map to a selected node.
- Existing simulation, sidebar, insights and agent logic are retained.
- Removed the misleading GOES-16 satellite-data log message.

## Map technology
The map loads Leaflet 1.9.4 at runtime from the public unpkg CDN and uses a CARTO dark basemap with OpenStreetMap data. Internet access is required for map assets/tiles.

## Next stages
1. Replace straight geographic links with road-following routes using a routing API/engine.
2. Extend CSV import with city/latitude/longitude/type fields.
3. Add weather and traffic risk layers.
4. Add 3 recovery strategies and Agent War Room.
5. Add shipment animation and human-approved execution.
