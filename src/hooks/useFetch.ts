import { useEffect, useState } from "react";

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    let mounted = true;
    async function fetchData() {
      try {
        const res = await fetch(url);
        const json = await res.json();
        if (mounted) setData(json);
      } catch (err) {
        // noop - keep simple for demo
        console.error(err);
      }
    }
    fetchData();
    return () => {
      mounted = false;
    };
  }, [url]);

  return data;
}
