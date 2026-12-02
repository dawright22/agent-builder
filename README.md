# Agent Builder

Experimental coding-assistant skill for building and preparing AI agents for
Microsoft 365 Copilot or Microsoft Marketplace using Git-Ape principles.

**Gather -> Design -> Build -> Prove -> Approve -> Deliver -> Operate.**

This repository contains an instructional skill, not a deployed agent, CLI,
Microsoft 365 plugin or runtime security boundary. It does not install tools,
authenticate accounts, provision resources or publish anything automatically.

## Routes

| Requirement | Tooling |
|---|---|
| Supported Microsoft 365 Copilot plugins | Available `wiqd` community skill and its separately installed CLI |
| Custom models and orchestration | Microsoft Agent Framework |
| Custom engine surfaced in Microsoft 365 Copilot | Microsoft 365 Agents SDK and Agents Toolkit |
| Suitable managed low-code workflows | Copilot Studio |
| Public Microsoft Marketplace distribution | Readiness evidence and publisher submission hand-off, not automated certification |

The workflow first considers conventional code, RAG and existing SaaS agents.
Building an agent is not the default answer to every problem.

## Use with a coding assistant

Review [SKILL.md](SKILL.md) and its bundled references before installation.
Using your host's documented skill installation mechanism, install the complete
skill as `agent-builder`, preserving `SKILL.md` and `references/` together.
Choose project or personal scope explicitly, pin/review the source revision and
files, and never overwrite an existing skill without reconciling its changes.
Reload the host and verify discovery before invoking it.

For hosts supporting file-based skills, project scope commonly uses
`.github/skills/agent-builder/` and Copilot personal scope uses
`.copilot/skills/agent-builder/` under the user's home directory.
Check your client's documented discovery support rather than assuming either
location is active. Cloning this repository alone does not activate the skill.

Example request after verified discovery:

> Build an incident-triage agent for Microsoft 365 Copilot. Start with requirements
> and a local build; do not provision, upload, share or publish yet.

### Skill dependencies

The Microsoft 365 plugin route requires an independently available `wiqd` skill.
Review [the WIQD community skill source](https://github.com/dawright22/wiqd-skill)
and [upstream WIQD](https://microsoft.github.io/wiqd/) separately.
This repository does not vendor that skill, install its CLI or accept its EULA.
Missing required skills block the affected route.

The `agent-building` pack mentioned in the skill is part of the Git-Ape
contribution, not a pack installed or managed by this standalone repository.
Git-Ape discovery installs from approved pinned Git-Ape revisions, not from this
repository's attribution URL. The contribution's merge/availability must be
verified before attempting registry installation.

Azure operations require available Git-Ape skills and separate confirmation.
Use Git-Ape Azure integrations only in development/demo/sandbox environments;
the framework remains experimental and unsuitable for production deployment.

## Validation

Node.js 24 or later is required for the dependency-free contract suite:

```text
npm test
```

Tests check local reference integrity, required procedure sections and important
instructional boundaries. They do not execute WIQD, test assistant compliance,
evaluate an agent, upload a package or verify tenant/store publication.
See [acceptance and self-review](references/acceptance.md) for historical Git-Ape
validation evidence, unexecuted behavioural scenarios and residual risks.

## Provenance and licence

Extracted from the Agent Builder community contribution to
[Azure/git-ape](https://github.com/Azure/git-ape) at commit
`b533bcdac298b273937d73daa7b912a43c1fa28d`.
The original MIT licence and copyright notice are preserved in [LICENSE](LICENSE).
Standalone changes add source/support attribution and local documentation/tests;
the existing Git-Ape contribution is not moved or removed.

Independent experimental community contribution by dawright22, not maintained
or endorsed by the WIQD or Git-Ape teams.

Support: [repository issues](https://github.com/dawright22/agent-builder/issues).
