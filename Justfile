host := "0.0.0.0"
default_site := "qishusolution"
default_port := "3009"

default:
	@just --list

install:
	pnpm install

dev site=default_site port=default_port:
	rm -f sites/{{site}}/.astro/data-store.json sites/{{site}}/.astro/content-assets.mjs
	pnpm --dir sites/{{site}} astro sync
	pnpm --dir sites/{{site}} astro dev --host {{host}} --port {{port}}

dev-bg site=default_site port=default_port:
	mkdir -p sites/{{site}}/.astro
	rm -f sites/{{site}}/.astro/data-store.json sites/{{site}}/.astro/content-assets.mjs
	pnpm --dir sites/{{site}} astro sync
	setsid pnpm --dir sites/{{site}} astro dev --host {{host}} --port {{port}} > sites/{{site}}/.astro/dev.log 2>&1 < /dev/null & echo $! > sites/{{site}}/.astro/dev.pid

dev-stop site=default_site:
	@if [ -f sites/{{site}}/.astro/dev.pid ]; then kill "$(cat sites/{{site}}/.astro/dev.pid)" && rm sites/{{site}}/.astro/dev.pid; else echo "No dev pid file found for {{site}}"; fi

dev-logs site=default_site:
	tail -f sites/{{site}}/.astro/dev.log

build site=default_site:
	pnpm --dir sites/{{site}} build

build-all:
	pnpm -r build

preview site=default_site port=default_port:
	pnpm --dir sites/{{site}} astro preview --host {{host}} --port {{port}}

verify-qishusolution:
	pnpm --dir sites/qishusolution build && pnpm --dir sites/qishusolution verify
