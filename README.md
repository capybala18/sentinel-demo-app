# sentinel-demo-app

Minimal zero-dependency Node app used to prove Coolify deploy paths
(Sentinel phase-8 B10 trial). `/healthz` returns `{status, version}`;
the version string changes per commit so auto-deploy proofs can assert
which build is live. Public repo, no secrets.
