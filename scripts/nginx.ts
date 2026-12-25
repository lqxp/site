/** The site's rules for nginx: bun scripts/nginx.ts > qxchat-site.conf. The README says where to put them. */
import { languages } from '../app/utils/languages'
import { moved } from '../app/utils/moved'

const others = languages.filter(lang => lang !== 'en')
console.log(`# Written by scripts/nginx.ts of the site: change it there. To include in the server block of getqxchat.com.
root /var/www/qxch.at;
charset utf-8;
absolute_redirect off;
gzip on;
gzip_types text/css text/javascript application/javascript application/json image/svg+xml;
# A page is a folder with its index.html: /press answers without a final slash, and never with another page.
error_page 404 /404.html;
location / { try_files $uri $uri/index.html =404; }
${others.map(lang => `location /${lang}/ { error_page 404 /${lang}/404/index.html; try_files $uri $uri/index.html =404; }
location = /${lang}/404 { return 404; error_page 404 /${lang}/404/index.html; }`).join('\n')}
location = /404 { return 404; }
# Older addresses.
${moved.map(([from, to]) => `location = ${from} { return 301 ${to}; }`).join('\n')}`)
