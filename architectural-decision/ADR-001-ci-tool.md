# ADR-001: Select a Continuous Integration Tool

## Status

Accepted

## Date

2026-12-29

## Context

The Weekly Meal Planner repository is hosted on GitHub and currently contains a React, TypeScript, Vite, and Tailwind CSS frontend in `frontend/`. It has no CI/CD configuration.

The existing local validation commands are:

- `npm ci` for reproducible dependency installation.
- `npm run lint` for Oxlint.
- `npm run build` for TypeScript checking and the Vite production build.

The planned Go backend and database are not implemented yet. Kubernetes is expected to be the future deployment environment, but continuous deployment is outside the scope of this decision.

## Decision Drivers

The CI tool should provide:

1. Direct integration with GitHub pull requests.
2. Low setup and maintenance overhead.
3. Reliable hosted Linux runners and dependency caching.
4. Straightforward Node/npm and future Go support.
5. Compatibility with future self-hosted or Kubernetes-related automation.
6. Minimal additional services and operating cost.
7. Mature documentation and a broad ecosystem.

## Options Considered

| Tool | Advantages | Disadvantages for this repository | Evaluation |
| --- | --- | --- | --- |
| **GitHub Actions** | Native GitHub checks, events, secrets, permissions, and runners; workflows live beside the code; supports hosted and self-hosted runners; simple support for Node and Go; can grow with future Kubernetes workflows | Some coupling to GitHub and its marketplace action ecosystem | **Best fit** |
| **CircleCI** | Mature hosted CI, caching, reusable configuration, and GitHub integration | Requires another account, project integration, and service to operate without a current requirement that GitHub Actions cannot satisfy | Good alternative |
| **GitLab CI/CD** | Strong pipeline-as-code, reusable components, DevSecOps features, and hosted or self-hosted runners | Best value comes from hosting source and project workflows in GitLab; introduces platform fragmentation for a GitHub repository | Poor fit |
| **Azure Pipelines** | Enterprise controls, mature Microsoft-hosted and self-hosted agents, and strong Azure/Kubernetes integration | Requires an Azure DevOps organization and project; adds operational complexity for this small repository | Poor fit |
| **Buildkite** | Flexible managed control plane with hosted, self-hosted, and Kubernetes-oriented agent options | Valuable at greater scale or with specialized runner requirements; unnecessarily complex and costly for the current workload | Too advanced |
| **Jenkins** | Highly customizable, portable, self-hostable, and extensively extensible through plugins | Requires maintaining a controller, agents, plugins, credentials, backups, upgrades, and security configuration | Too much overhead |

## Research Summary

GitHub Actions is the leading choice for GitHub-hosted projects and personal projects. It runs repository-local YAML workflows in response to GitHub events and provides Linux, Windows, macOS, and self-hosted runners.

GitLab CI provides similarly capable pipeline-as-code and runner options, but its strongest integration is within GitLab. Jenkins also supports pipeline-as-code and GitHub multibranch discovery, but requires infrastructure and plugin administration. CircleCI, Azure Pipelines, and Buildkite can integrate with GitHub, but each adds a separate platform or operating model that is not justified by the repository's current needs.

Current industry data further supports GitHub Actions as a mainstream option: the JetBrains State of CI/CD 2026 survey reports organizational use of GitHub Actions at 47%, GitLab CI at 32%, and Jenkins at 28%.

## Decision

Use **GitHub Actions** for continuous integration.

The first workflow should:

- Run for pull requests and pushes to the default branch.
- Use a GitHub-hosted Ubuntu runner.
- Use Node.js 22 because it satisfies the current frontend dependency requirements.
- Install dependencies with `npm ci`.
- Cache npm dependencies by the committed lockfile.
- Run `npm run lint`.
- Run `npm run build`.
- Cancel superseded runs on the same branch.
- Use read-only repository permissions.

The workflow is implemented in `.github/workflows/ci.yml`. Repository branch protection is a separate GitHub setting and must be configured by an administrator after the workflow has run.

## Consequences

### Positive

- No additional CI service or account is required.
- Pull-request failures are visible directly in GitHub.
- The workflow can reproduce the current local checks.
- Dependency installation is deterministic because of the committed npm lockfile.
- Separate frontend and Go jobs can be added later without changing CI platforms.
- Hosted runners can be used initially, with self-hosted runners introduced later only if required.

### Negative

- Workflow configuration becomes coupled to GitHub Actions syntax.
- Reusable marketplace actions add third-party supply-chain risk and must be reviewed.
- A repository administrator must configure the default branch to require the CI check.

## Out of Scope

This decision does not cover:

- Kubernetes deployment.
- Production container images.
- Container registry publishing.
- Deployment secrets and cluster credentials.
- Environment approvals, promotion, rollback, or smoke tests.
- The future Go backend pipeline.

CD should be evaluated separately after Kubernetes infrastructure and runtime requirements are defined.

## Sources

- [Understanding GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions)
- [GitHub Actions dependency caching](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching)
- [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- [The State of CI/CD in 2026 - JetBrains](https://blog.jetbrains.com/teamcity/2026/10/state-of-cicd-2026-report/)
- [GitLab CI/CD](https://docs.gitlab.com/ci/)
- [Jenkins Pipeline as Code](https://www.jenkins.io/doc/book/pipeline/pipeline-as-code/)
- [CircleCI getting started and VCS integration](https://circleci.com/docs/guides/getting-started/first-steps/)
- [Azure Pipelines agents](https://learn.microsoft.com/en-us/azure/devops/pipelines/agents/agents?view=azure-devops)
- [Buildkite agent overview](https://buildkite.com/docs/agent)
