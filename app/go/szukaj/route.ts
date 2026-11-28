import { NextResponse } from 'next/server';
import { affiliateUrl } from '@/lib/affiliate';

// /go/szukaj/?q=... -> wyszukiwarka GetYourGuide z ID partnera
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get('q') || '';
  return NextResponse.redirect(affiliateUrl({ source: 'gyg', type: 'wycieczka', title: '', query: q })!, 302);
}
