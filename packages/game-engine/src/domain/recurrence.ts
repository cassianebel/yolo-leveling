export const RECURRENCE_PERIODS = ["daily", "weekly", "monthly"] as const;

export type RecurrencePeriod = (typeof RECURRENCE_PERIODS)[number];

export const RECURRENCE_MODES = ["calendar", "flexible"] as const;

export type RecurrenceMode = (typeof RECURRENCE_MODES)[number];

export interface FlexibleRecurrence {
  readonly mode: "flexible";
  readonly period: RecurrencePeriod;
  readonly targetCompletions: number;
}

export const WEEKDAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export type Weekday = (typeof WEEKDAYS)[number];

export type CalendarRecurrence =
  | {
      readonly mode: "calendar";
      readonly period: "daily";
    }
  | {
      readonly mode: "calendar";
      readonly period: "weekly";
      readonly weekdays: readonly Weekday[];
    }
  | {
      readonly mode: "calendar";
      readonly period: "monthly";
      readonly daysOfMonth: readonly number[];
    };

export type Recurrence = CalendarRecurrence | FlexibleRecurrence;
