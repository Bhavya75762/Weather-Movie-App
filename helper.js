export const fetchJson = async (url) => {
    const response = await fetch(url);
    const contentType = response.headers.get('Content-Type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
        data = await response.json();
    }

    if (!response.ok) {
        const message = data && data.Error ? data.Error : response.statusText || 'Unable to fetch data.';
        throw new Error(message);
    }

    if (!data) {
        throw new Error('Invalid API response.');
    }

    return data;
};
