import { getBirthGuideContent } from "@/app/(site)/guides/[state]/birth-certificate/guide-content";
import { RECORD_GUIDE_DATA } from "@/app/(site)/guides/record-guide-data";
import { BIRTH_GUIDE_SOURCES } from "@/lib/seo";

export type RecordKind = "birth" | "death" | "marriage" | "divorce";

export interface HubRecordOffice {
  kind: RecordKind;
  authority: string;
  route: string;
  detail: string;
  officialUrl: string;
  guideHref: string;
}

/**
 * Which office holds each record type in a state, for the state hub. Reuses the
 * reviewed guide data (no new facts): death/marriage/divorce and 37 birth
 * states from RECORD_GUIDE_DATA, and the 13 hand-written birth guides from
 * their "Issuing authority", "Where to request" and "Record location" facts.
 * Returns [] for jurisdictions without guides (Vermont, Wyoming).
 */
export function getHubRecordOffices(state: string): HubRecordOffice[] {
  if (!Object.hasOwn(RECORD_GUIDE_DATA, state)) return [];
  const entry = RECORD_GUIDE_DATA[state as keyof typeof RECORD_GUIDE_DATA];
  const records = entry.records as Partial<
    Record<RecordKind, { url: string; authority: string; route: string; detail: string }>
  >;
  const guideHref = (kind: RecordKind) => `/guides/${state}/${kind}-certificate`;
  const offices: HubRecordOffice[] = [];

  const birth = records.birth;
  if (birth) {
    offices.push({ kind: "birth", ...pick(birth), guideHref: guideHref("birth") });
  } else {
    const source = BIRTH_GUIDE_SOURCES[state];
    const guide = source ? getBirthGuideContent(state, entry.name, source.url) : undefined;
    const fact = (label: string) => guide?.quickFacts.find((f) => f.label === label)?.value;
    const authority = fact("Issuing authority");
    const route = fact("Where to request");
    if (guide && authority && route) {
      offices.push({
        kind: "birth",
        authority,
        route,
        detail: fact("Record location") ?? "",
        officialUrl: guide.sources[0]?.href ?? source!.url,
        guideHref: guideHref("birth"),
      });
    }
  }

  for (const kind of ["death", "marriage", "divorce"] as const) {
    const record = records[kind];
    if (record) offices.push({ kind, ...pick(record), guideHref: guideHref(kind) });
  }
  return offices;
}

function pick(record: { url: string; authority: string; route: string; detail: string }) {
  return {
    authority: record.authority,
    route: record.route,
    detail: record.detail,
    officialUrl: record.url,
  };
}
