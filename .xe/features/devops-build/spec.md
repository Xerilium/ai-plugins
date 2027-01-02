---
id: devops-build
title: DevOps Build
description: Checks every change so a listing that cannot install never merges.
dependencies: []
---

<!-- markdownlint-disable single-title -->

# Feature: DevOps Build

## Purpose

Check every change to the marketplace the same way, so what merges can be installed.

## Scenarios

### FR:ci: Check every change

Maintainer needs to check every pull request automatically so that a broken listing never merges.

- **FR:ci.@gh-action** (P1): Interface: `.github/workflows/pr-build.yml`
- **FR:ci.@cli** (P2): Interface: `scripts/check-listing.ts`
- **FR:ci.triggers** (P1): Workflow MUST run on every pull request and on every push to `main`
- **FR:ci.test** (P1): Workflow MUST report the unit tests and the listing check as one check named `Test`
- **FR:ci.listing** (P1): Listing check MUST fail for each npm-sourced plugin whose package is not on npm
  - **FR:ci.listing.version** (P2): Listing check MUST fail for each exact version pin that npm does not have
  - **FR:ci.listing.report** (P2): Listing check MUST name each failing plugin and package
  - **FR:ci.listing.unreachable** (P1): Listing check MUST fail when it cannot get an answer from npm
- **FR:ci.least-privilege** (P1): Workflow MUST hold a read-only repository token
- **FR:ci.pinned-tools** (P1): Workflow MUST name each GitHub Action by full commit SHA

## Data Model

None

## Architecture Constraints

- Workflow runs on a GitHub-hosted runner because this public repository runs code from forks.

## External Dependencies

- npm registry
