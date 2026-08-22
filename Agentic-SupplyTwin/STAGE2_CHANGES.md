# Agentic SupplyTwin V2 — Stage 2

## Added
- Real road-following logistics routes using the public OSRM routing service.
- Road distance and estimated driving time shown on route hover.
- Disrupted road segment visualization.
- AI alternative reroute drawn on the map after a route-block disruption.
- Route Intelligence panel with distance, road ETA, estimated extra cost and risk.
- Three recovery strategy cards (Shortest / AI Reroute / Low Cost).

## Demo
1. Start the app and wait briefly for ROAD ROUTING to finish.
2. Select **Route Block** in the disruption controls.
3. Run the simulation.
4. The blocked route appears red/dashed and the AI alternative appears cyan/dashed.
5. Hover a road route to see real road distance and estimated driving time.

## Note
Map tiles and routing require an internet connection. OSRM's public demo server is suitable for development/demo use; for production, use a hosted routing provider or your own OSRM instance.
