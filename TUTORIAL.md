# Tutorial: From Empty Project to Live CI/CD

This tutorial is designed for startup teams joining the Seattle cohort.

## Step 1: Accounts and Access

1. Create or confirm your Harness account.
2. Confirm access to your GitHub/GitLab repo.
3. Confirm cloud credentials for AWS, Azure, or GCP.
4. Ensure Docker is installed locally.

## Step 2: Create Core Harness Structure

1. Create your Organization.
2. Create your Project.
3. Invite all team members with proper permissions.

Expected output: shared team workspace in Harness.

## Step 3: Connect Git and Cloud

1. Add Git connector to your app repo.
2. Add secret manager connector.
3. Add cloud provider connector.
4. Validate connector health in the Harness UI.

Expected output: all connectors healthy.

## Step 4: Install Delegate

1. Choose delegate runtime (Kubernetes or Docker).
2. Install delegate using generated install instructions.
3. Verify delegate status is active.

Expected output: delegate online and reachable.

## Step 5: Define Service and Environments

1. Create service linked to repo/manifests.
2. Define dev/staging/prod environments.
3. Define infrastructure details for each environment.

Expected output: reusable service + environment model.

## Step 6: Build CI Pipeline

1. Create CI pipeline with test/build steps.
2. Build Docker image or artifact.
3. Push artifact to registry.
4. Add trigger for PR or merge.

Expected output: automatic artifact generation.

## Step 7: Build CD Pipeline

1. Create deployment pipeline from CI artifact.
2. Add manual approval gate if required.
3. Deploy to test environment.
4. Add rollback strategy.

Expected output: repeatable deployment workflow.

## Step 8: Add Reliability Controls

1. Configure verification checks.
2. Add optional feature flag controls.
3. Set failure strategies and notifications.

Expected output: safer production path.

## Step 9: Production Readiness Review

1. Validate permissions and secret hygiene.
2. Validate observability and rollback path.
3. Confirm owner for each pipeline.
4. Record runbook and incident contacts.

Expected output: team can operate independently.

## Step 10: Demo and Handoff

1. Demonstrate full flow: code change -> CI -> CD -> live app.
2. Submit your final runbook.
3. Join post-week support channel and office hours.

Expected output: complete handoff and continuity.
