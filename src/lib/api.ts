export async function fetchMultipleData(fetch: typeof window.fetch, inputList: string[]) {
  const results = await Promise.all(
    inputList.map(async (symbol) => {
      const res = await fetch(`/api/stock?source=twse&base_url=https://mis.twse.com.tw/stock/api/getStockInfo.jsp&ex_ch=${symbol}`);
      const data = await res.json();
      return { symbol, data };
    })
  );

  return results;
}

export async function fetchFugleCandlesData(fetch: typeof window.fetch, input: { code: string; name: string } | { code: string; name: string }[]) {
  if (!Array.isArray(input)) {
    // 單一物件
    const res = await fetch(`/api/stock?source=fugle&symbol=${input.code}`);
    const data = await res.json();
    return [{ ...input, data }]; // 保留 code、name，附加 data
  }

  // 物件陣列
  const results = await Promise.all(
    input.map(async ({ code, name }) => {
      const res = await fetch(`/api/stock?source=fugle&symbol=${code}`);
      const data = await res.json();
      return { code, name, data };
    })
  );
  return results;
}