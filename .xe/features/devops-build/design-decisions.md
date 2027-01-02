# Design Decisions: DevOps Build

## The check runs on GitHub-hosted runners

**Decision**: `pr-build.yml` runs on `ubuntu-latest`.

**Date**: 2027-01-01

**Why**: The repository is public. Pull requests from forks run code, and standard hosted runners are free for public repositories.

**Rejected**: Self-hosted runners. They would run fork code on our own machines.
