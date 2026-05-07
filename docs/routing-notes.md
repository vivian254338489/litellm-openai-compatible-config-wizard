# Routing Notes

Use a small rollout:

1. Verify `/models`.
2. Run one tiny chat completion.
3. Route low-risk tasks first.
4. Log fallback reason and selected route.
5. Review cost, latency, retry rate, and quality after real usage.

Do not claim a route is cheaper, faster, or more reliable without current measured data.
