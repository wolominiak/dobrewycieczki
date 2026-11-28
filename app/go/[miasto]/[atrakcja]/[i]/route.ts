import { NextResponse } from 'next/server';
import { getAttraction, getCity } from '@/lib/data';
import { affiliateUrl, enabled } from '@/lib/affiliate';

// Zamaskowany link partnerski: /go/<miasto>/<atrakcja>/<nr oferty>/
// Specjalny przypadek: /go/<miasto>/karta/0/ = karta miejska Go City
export async function GET(req: Request, { params }: { params: Promise<{ miasto: string; atrakcja: string; i: string }> }) {
  const { miasto, atrakcja, i } = await params;
  const home = new URL('/', req.url);
  if (atrakcja === 'karta') {
    const c = getCity(miasto);
    const url = c?.gocity && enabled('gocity') ? affiliateUrl({ source: 'gocity', type: 'karta', title: '', url: c.gocity }) : null;
    return NextResponse.redirect(url || home, 302);
  }
  const a = getAttraction(miasto, atrakcja);
  const o = a?.offers[Number(i)];
  const url = o ? affiliateUrl(o) : null;
  return NextResponse.redirect(url || new URL(a ? `/${miasto}/${atrakcja}/` : '/', req.url), 302);
}
