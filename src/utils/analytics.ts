type AnalyticsSurface = string;

type FeatureEvent = {
  surface: AnalyticsSurface;
  feature: string;
  action: string;
  item_id?: string;
  value?: string | number | boolean;
};

type EventData = {
  feature_use: FeatureEvent;
  copy_success: {
    surface: AnalyticsSurface;
    format: string;
    language?: string;
  };
  preference_change: {
    surface: AnalyticsSurface;
    preference: string;
    value: string | number | boolean;
  };
};

export function trackEvent<Name extends keyof EventData>(
  _name: Name,
  _data: EventData[Name]
): void {}
