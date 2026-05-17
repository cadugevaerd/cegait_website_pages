PROFILE ?= gmail
BUCKET  ?= www.cegait.com.br

SYNC_FLAGS = --delete \
	--exclude ".git/*" \
	--exclude ".gitattributes" \
	--exclude ".claude/*" \
	--exclude "CLAUDE.md" \
	--exclude "README.md" \
	--exclude "Makefile" \
	--exclude "index_old.html" \
	--exclude ".DS_Store" \
	--exclude "*/.DS_Store"

.PHONY: help deploy dry-run ls fix-content-types

help:
	@echo "Targets:"
	@echo "  deploy             - Sync site + fix UTF-8 Content-Type headers"
	@echo "  dry-run            - Preview deploy without uploading"
	@echo "  fix-content-types  - Re-set Content-Type with charset=utf-8 on existing objects"
	@echo "  ls                 - List current bucket contents"

deploy:
	aws --profile $(PROFILE) s3 sync . s3://$(BUCKET)/ $(SYNC_FLAGS)
	$(MAKE) fix-content-types

dry-run:
	aws --profile $(PROFILE) s3 sync . s3://$(BUCKET)/ $(SYNC_FLAGS) --dryrun

# Force UTF-8 charset on all text assets so accented characters render correctly.
# Also normalises .jsx (which AWS detects as binary/octet-stream by default) to JS.
fix-content-types:
	aws --profile $(PROFILE) s3 cp s3://$(BUCKET)/ s3://$(BUCKET)/ \
		--recursive --exclude "*" --include "*.html" \
		--metadata-directive REPLACE --content-type "text/html; charset=utf-8"
	aws --profile $(PROFILE) s3 cp s3://$(BUCKET)/ s3://$(BUCKET)/ \
		--recursive --exclude "*" --include "*.css" \
		--metadata-directive REPLACE --content-type "text/css; charset=utf-8"
	aws --profile $(PROFILE) s3 cp s3://$(BUCKET)/ s3://$(BUCKET)/ \
		--recursive --exclude "*" --include "*.jsx" --include "*.js" \
		--metadata-directive REPLACE --content-type "application/javascript; charset=utf-8"
	aws --profile $(PROFILE) s3 cp s3://$(BUCKET)/ s3://$(BUCKET)/ \
		--recursive --exclude "*" --include "*.txt" \
		--metadata-directive REPLACE --content-type "text/plain; charset=utf-8"
	aws --profile $(PROFILE) s3 cp s3://$(BUCKET)/ s3://$(BUCKET)/ \
		--recursive --exclude "*" --include "*.svg" \
		--metadata-directive REPLACE --content-type "image/svg+xml; charset=utf-8"

ls:
	aws --profile $(PROFILE) s3 ls s3://$(BUCKET)/ --recursive --human-readable --summarize
