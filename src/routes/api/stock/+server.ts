import { json } from '@sveltejs/kit';
import { RestClient } from '@fugle/marketdata';
import { FUGLE_API_KEY } from '$env/static/private';

const fugle_client = new RestClient({ apiKey: FUGLE_API_KEY });

export async function GET({ url }) {
  const source = url.searchParams.get('source') ?? 'fugle';

  try {
    if (source === 'fugle') {
      // ✅ Fugle API
      
      const symbol = url.searchParams.get('symbol') ?? '2330';
      const data = await fugle_client.stock.intraday.candles({ symbol, timeframe: '3' });
      return json(data);

    } else if (source === 'twse') {
      // ✅ TWSE API
      const baseUrl = url.searchParams.get('base_url');
      const ex_ch = url.searchParams.get('ex_ch');

      if (!baseUrl) {
        return json({ error: 'Missing base_url parameter' }, { status: 400 });
      }

      let fullUrl: URL;
      try {
        fullUrl = new URL(baseUrl);
      } catch {
        return json({ error: 'Invalid base_url format' }, { status: 400 });
      }

      if (fullUrl.hostname.includes('twse.com.tw')) {
        fullUrl.searchParams.set('json', '1');
        fullUrl.searchParams.set('delay', '0');

        if (!ex_ch) {
          return json({ error: 'Missing ex_ch parameter for TWSE' }, { status: 400 });
        }
        fullUrl.searchParams.set('ex_ch', ex_ch);
      }

      const res = await fetch(fullUrl.toString());
      if (!res.ok) {
        return json({ error: 'Failed to fetch TWSE data', status: res.status }, { status: res.status });
      }

      const data = await res.json();
      return json(data);
    }

    // 如果 `source` 不認得
    return json({ error: 'Invalid source parameter' }, { status: 400 });

  } catch (err) {
    return json({ error: 'Failed to fetch data', message: err.message }, { status: 500 });
  }
}
