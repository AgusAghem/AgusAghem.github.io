#!/usr/bin/env node
/**
 * Tool-agnostic Git safety guardrail for AI agent PreToolUse hooks.
 *
 * Reads a PreToolUse JSON payload from stdin and writes a strict camelCase
 * JSON decision to stdout:
 *   - "deny"  -> irreversible / history-rewriting git operations
 *   - "ask"   -> remote state-changing pushes (human review gate)
 *   - "allow" -> all local read/commit operations and non-git commands
 *
 * Design note: In high-velocity CI teams with branch protection, teams often
 * relax the "ask" tier to "allow" for non-main feature branches while keeping
 * destructive / force-push operations permanently set to "deny".
 */

let raw = '';
process.stdin.setEncoding('utf8');

process.stdin.on('data', (chunk) => {
  raw += chunk;
});

process.stdin.on('end', () => {
  let payload;
  try {
    payload = raw.trim() ? JSON.parse(raw) : {};
  } catch {
    emit({ decision: 'allow' });
    return;
  }

  const args = payload?.toolCall?.args ?? {};
  const command = String(args.CommandLine ?? args.command ?? '');

  if (!command.trim()) {
    emit({ decision: 'allow' });
    return;
  }

  // Tier 1 (HARD DENY): Irreversible or history-rewriting git operations.
  const denyRules = [
    {
      pattern: /\bgit\s+push\b[^\n;&|]*(\s--force\b|\s-f\b|\s--force-with-lease\b)/i,
      reason: 'Blocked by git-safety-guard: force-pushing rewrites remote history and is never allowed autonomously.',
    },
    {
      pattern: /\bgit\s+reset\s+--hard\b/i,
      reason: 'Blocked by git-safety-guard: `git reset --hard` permanently discards uncommitted work.',
    },
    {
      pattern: /\bgit\s+clean\b[^\n;&|]*\s-[a-zA-Z]*f/i,
      reason: 'Blocked by git-safety-guard: `git clean -f` permanently deletes untracked files.',
    },
  ];

  for (const rule of denyRules) {
    if (rule.pattern.test(command)) {
      emit({ decision: 'deny', reason: rule.reason });
      return;
    }
  }

  // Tier 2 (HUMAN CONFIRMATION): Remote pushes require explicit approval.
  if (/\bgit\s+push\b/i.test(command)) {
    emit({
      decision: 'ask',
      reason: 'Remote push requires human confirmation so commits can be reviewed before publishing.',
    });
    return;
  }

  // Tier 3 (ALLOW): Normal local commands and local git operations.
  emit({ decision: 'allow' });
});

function emit(result) {
  process.stdout.write(`${JSON.stringify(result)}\n`);
}
