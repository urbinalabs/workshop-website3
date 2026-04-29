#!/usr/bin/env bash
set -euo pipefail

RULESET_NAME="Protect main"
REQUIRED_STATUS_CHECK="Verify static website"

if ! command -v gh >/dev/null 2>&1; then
  echo "GitHub CLI is required. Run: mise install"
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "GitHub CLI is not authenticated. Run: gh auth login"
  exit 1
fi

repository="$(gh repo view --json nameWithOwner --jq '.nameWithOwner')"
owner="${repository%/*}"
repo="${repository#*/}"

echo "Configuring ${repository}"

gh api \
  --method PATCH \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  "/repos/${owner}/${repo}" \
  -F delete_branch_on_merge=true \
  -F allow_squash_merge=true \
  -F allow_merge_commit=false \
  -F allow_rebase_merge=false \
  -F has_issues=false \
  -F has_wiki=false \
  -F has_projects=false \
  >/dev/null

if gh api \
  --method DELETE \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  "/repos/${owner}/${repo}/vulnerability-alerts" \
  >/dev/null 2>&1; then
  echo "Disabled Dependabot alerts"
else
  echo "Could not disable Dependabot alerts. This may be enforced by the account or organization."
fi

ruleset_body="$(mktemp)"
trap 'rm -f "${ruleset_body}"' EXIT

cat >"${ruleset_body}" <<JSON
{
  "name": "${RULESET_NAME}",
  "target": "branch",
  "enforcement": "active",
  "conditions": {
    "ref_name": {
      "include": ["refs/heads/main"],
      "exclude": []
    }
  },
  "rules": [
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": false,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": true,
        "allowed_merge_methods": ["squash"]
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [
          {
            "context": "${REQUIRED_STATUS_CHECK}"
          }
        ]
      }
    },
    {
      "type": "deletion"
    },
    {
      "type": "non_fast_forward"
    }
  ]
}
JSON

ruleset_id="$(
  gh api \
    -H "Accept: application/vnd.github+json" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    "/repos/${owner}/${repo}/rulesets" \
    --jq "map(select(.name == \"${RULESET_NAME}\"))[0].id // \"\""
)"

if [[ -n "${ruleset_id}" ]]; then
  gh api \
    --method PATCH \
    -H "Accept: application/vnd.github+json" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    "/repos/${owner}/${repo}/rulesets/${ruleset_id}" \
    --input "${ruleset_body}" \
    >/dev/null
  echo "Updated ${RULESET_NAME} ruleset"
else
  gh api \
    --method POST \
    -H "Accept: application/vnd.github+json" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    "/repos/${owner}/${repo}/rulesets" \
    --input "${ruleset_body}" \
    >/dev/null
  echo "Created ${RULESET_NAME} ruleset"
fi

echo "GitHub repository configuration complete"
