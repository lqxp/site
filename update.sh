{
set -e
git fetch origin
git reset --hard origin/main
bun install
bun run build
sudo rsync -a --delete .output/public/ /var/www/qxch.at/
# The rules nginx includes: written again each time, loaded only if they changed.
rules=/etc/nixos/data/getqxchat.com/site.conf
bun scripts/nginx.ts > .output/site.conf
if ! sudo cmp -s .output/site.conf "$rules"; then
  sudo install -D -m 644 .output/site.conf "$rules"
  sudo systemctl reload nginx
  sleep 2
fi
# An address that leads nowhere must be answered with 404.
code=$(curl -s -o /dev/null -w '%{http_code}' https://getqxchat.com/no-such-page)
[ "$code" = 404 ] || { echo "The server answers $code to an unknown address, not 404: does nginx include $rules? See the README, 'The web server'." >&2; exit 1; }
exit
}
