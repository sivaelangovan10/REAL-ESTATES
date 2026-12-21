import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { getErrorMessage } from '../api/client';

/**
 * Runs `request(signal)` whenever `deps` change and exposes loading / error / data.
 * `request` must return the API envelope: { data, pagination? }.
 */
export default function useFetch(request, deps = []) {
  const [state, setState] = useState({ data: null, meta: null, loading: true, error: '', status: null });
  const [tick, setTick] = useState(0);
  const requestRef = useRef(request);
  requestRef.current = request;

  useEffect(() => {
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: '' }));

    requestRef
      .current(controller.signal)
      .then((response) => {
        setState({ data: response.data ?? null, meta: response.pagination ?? null, loading: false, error: '', status: 200 });
      })
      .catch((error) => {
        if (axios.isCancel(error)) return;
        setState({ data: null, meta: null, loading: false, error: getErrorMessage(error), status: error.response?.status ?? 0 });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const refetch = useCallback(() => setTick((value) => value + 1), []);
  return { ...state, refetch };
}
