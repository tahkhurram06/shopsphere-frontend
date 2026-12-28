// Logs out when the server rejects the saved login token.
// Only the auth middleware's "Not authorized ..." replies count: other 401s,
// such as a wrong current password, must not end the session.
if (typeof window !== 'undefined') {
  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input, init) => {
    const response = await originalFetch(input, init);
    const sent = init?.headers?.Authorization;

    // Ignore replies to an older token, e.g. one that arrives after a new login.
    if (response.status === 401 && sent && sent === `Bearer ${localStorage.getItem('token')}`) {
      const body = await response.clone().json().catch(() => null);
      if (body?.message?.startsWith('Not authorized')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.replace('/login');
      }
    }

    return response;
  };
}
