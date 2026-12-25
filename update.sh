{
set -e
git fetch origin
git reset --hard origin/main
bun install
bun run build
sudo rsync -a --delete .output/public/ /var/www/qxch.at/
# An address that leads nowhere must be answered with 404.
code=$(curl -s -o /dev/null -w '%{http_code}' https://getqxchat.com/no-such-page)
[ "$code" = 404 ] || { echo "The server answers $code to an unknown address, not 404: see the README, 'The web server'." >&2; exit 1; }
exit
}
