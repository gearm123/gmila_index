export type RegionId = 'north' | 'center' | 'south' | 'jerusalem'

const CITY_IDS: Record<RegionId, string> = {
  north:
    'haifa acre kiryat-ata kiryat-yam ramat-yishai migdal-haemek afula tayibe-emek eilabun tiberias malkishua hadera or-akiva caesarea sdot-yam pardes-hanna harish baqa-al-gharbiyye',
  center:
    'tel-aviv tel-aviv-yafo jaffa ramat-gan bnei-brak bat-yam holon savyon yehud petah-tikva rishon-lezion beer-yaakov lod ramla kiryat-ekron ramat-hasharon hod-hasharon kfar-saba raanana ra-anana kfar-shmaryahu bnei-zion harutzim netanya kadima even-yehuda pardesiya kfar-yona lev-hasharon sharon tira tayibe',
  south: 'ashdod ashkelon kiryat-gat beer-sheva ramat-negev eilat',
  jerusalem: 'jerusalem beit-shemesh givat-shemesh',
}

const LOOKUP = new Map<string, RegionId>(
  Object.entries(CITY_IDS).flatMap(([region, ids]) => ids.split(' ').map((id) => [id, region as RegionId] as const)),
)

/** Unknown cities have no region. */
export function cityRegion(cityId: string): RegionId | undefined {
  return LOOKUP.get(cityId)
}
