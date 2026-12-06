import React from 'react';
import { ToolDefinition } from '../data/toolsRegistry';
import { TravelCalculatorsEngine } from './TravelCalculatorsEngine';
import { CurrencyToolsEngine } from './CurrencyToolsEngine';
import { FlightRoadToolsEngine } from './FlightRoadToolsEngine';
import { PackingTimeToolsEngine } from './PackingTimeToolsEngine';
import { CountryVisaToolsEngine } from './CountryVisaToolsEngine';
import { WeatherPlanningToolsEngine } from './WeatherPlanningToolsEngine';

export function ToolWorkspaceRouter({ tool }: { tool: ToolDefinition }) {
  switch (tool.category) {
    case 'travel-calculators':
      return <TravelCalculatorsEngine slug={tool.slug} />;
    case 'currency-money':
      return <CurrencyToolsEngine slug={tool.slug} />;
    case 'flight-airport':
    case 'road-trip-driving':
      return <FlightRoadToolsEngine slug={tool.slug} />;
    case 'packing-luggage':
    case 'time-world-clock':
      return <PackingTimeToolsEngine slug={tool.slug} />;
    case 'country-destination':
    case 'visa-documents':
      return <CountryVisaToolsEngine slug={tool.slug} />;
    case 'weather-environment':
    case 'travel-planning':
      return <WeatherPlanningToolsEngine slug={tool.slug} />;
    default:
      return <TravelCalculatorsEngine slug={tool.slug} />;
  }
}
